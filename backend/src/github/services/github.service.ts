import { BadGatewayException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
    GithubContributionsRes,
    GithubProfileOverviewRes,
    GithubUserRes,
} from '../interfaces/github-profile.interface';
import { GITHUB_API_URL, GITHUB_GRAPHQL_URL } from '../constants';

@Injectable()
export class GithubService {
    constructor(private readonly configService: ConfigService) {}

    async getProfileOverview(): Promise<GithubProfileOverviewRes> {
        const username = this.configService.get<string>('GITHUB_USERNAME');
        const token = this.configService.get<string>('GITHUB_TOKEN');

        if (!username || !token) {
            throw new BadGatewayException('GitHub username or token is not configured');
        }

        const [profileResult, contributionsResult] = await Promise.allSettled([
            this.fetchProfileOverview(username, token),
            this.fetchContributions(username, token),
        ]);

        if (profileResult.status === 'rejected' && contributionsResult.status === 'rejected') {
            throw new BadGatewayException('Failed to fetch GitHub profile and contributions');
        }

        const profileData = profileResult.status === 'fulfilled' ? profileResult.value : null;
        const contributionsData = contributionsResult.status === 'fulfilled' ? contributionsResult.value : null;

        return {
            username: profileData?.username ?? '',
            avatarUrl: profileData?.avatarUrl ?? '',
            profileUrl: profileData?.profileUrl ?? '',
            contributions: contributionsData ?? {
                colors: [],
                total: 0,
                weekly: { total: 0, days: [] },
            },
        };
    }

    // fetch 깃허브 api에서 프로필 정보 가져오기
    private async fetchProfileOverview(
        username: string,
        token: string,
    ): Promise<Pick<GithubProfileOverviewRes, 'username' | 'avatarUrl' | 'profileUrl'>> {
        try {
            const response = await fetch(`${GITHUB_API_URL}/users/${username}`, {
                headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` },
                signal: AbortSignal.timeout(5000),
            });

            if (!response.ok) {
                this.githubProfileApiError(response);
            }

            const body: unknown = await response.json();

            if (!this.isGithubUserRes(body)) {
                throw new BadGatewayException('Invalid GitHub user response');
            }

            return {
                username: body.login,
                avatarUrl: body.avatar_url,
                profileUrl: body.html_url,
            };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Failed to fetch GitHub profile overview';
            throw new BadGatewayException(message);
        }
    }

    // fetch 깃허브 graphql api에서 기여 내역 가져오기
    private async fetchContributions(
        username: string,
        token: string,
    ): Promise<GithubProfileOverviewRes['contributions']> {
        const response = await fetch(GITHUB_GRAPHQL_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            signal: AbortSignal.timeout(5000),
            body: JSON.stringify({
                query: `
                    query {
                        user(login: "${username}") {
                            contributionsCollection {
                                contributionCalendar {
                                    colors
                                    totalContributions
                                    weeks {
                                        contributionDays {
                                            date
                                            contributionCount
                                        }
                                    }
                                }
                            }
                        }
                    }
                `,
            }),
        });

        if (!response.ok) {
            throw new BadGatewayException('Failed to fetch GitHub contributions');
        }

        const body: unknown = await response.json();

        if (!this.isGithubContributionsRes(body)) {
            throw new BadGatewayException('Invalid GitHub contributions response');
        }

        const calendar = body.data.user.contributionsCollection.contributionCalendar;

        return {
            colors: calendar.colors,
            total: calendar.totalContributions,
            weekly: {
                total: calendar.weeks.reduce(
                    (sum, week) =>
                        sum + week.contributionDays.reduce((daySum, day) => daySum + day.contributionCount, 0),
                    0,
                ),
                days: calendar.weeks.flatMap((week) => week.contributionDays),
            },
        };
    }

    // 깃허브 api 에러 처리
    private githubProfileApiError(response: Response): never {
        if (response.status === 403) {
            throw new BadGatewayException('GitHub Forbidden');
        }

        if (response.status === 401) {
            throw new BadGatewayException('GitHub Requires authentication');
        }

        if (response.status === 304) {
            throw new BadGatewayException('GitHub Not modified');
        }

        throw new BadGatewayException(`GitHub API error: ${response.status} ${response.statusText}`);
    }

    // 타입가드: 깃허브 api에서 가져온 프로필 정보가 GithubUserRes 타입인지 확인
    private isGithubUserRes(value: unknown): value is GithubUserRes {
        if (!value || typeof value !== 'object') {
            return false;
        }

        const user = value as Record<string, unknown>;

        return (
            typeof user.login === 'string' && typeof user.avatar_url === 'string' && typeof user.html_url === 'string'
        );
    }

    /**
     * 타입가드: 깃허브 graphql api에서 가져온 기여 내역이 GithubContributionsRes 타입인지 확인
     * 현재 이파일들만 타입가드이므로 zod는 사용안함
     */
    private isGithubContributionsRes(value: unknown): value is GithubContributionsRes {
        if (!value || typeof value !== 'object') {
            return false;
        }

        const data = (value as Record<string, unknown>).data;
        if (!data || typeof data !== 'object') {
            return false;
        }

        const user = (data as Record<string, unknown>).user;
        if (!user || typeof user !== 'object') {
            return false;
        }

        const collection = (user as Record<string, unknown>).contributionsCollection;
        if (!collection || typeof collection !== 'object') {
            return false;
        }

        const calendar = (collection as Record<string, unknown>).contributionCalendar;
        if (!calendar || typeof calendar !== 'object') {
            return false;
        }

        const { colors, totalContributions, weeks } = calendar as Record<string, unknown>;
        return (
            Array.isArray(colors) &&
            colors.every((color) => typeof color === 'string') &&
            typeof totalContributions === 'number' &&
            Array.isArray(weeks) &&
            weeks.every((week) => {
                const days =
                    week && typeof week === 'object' ? (week as Record<string, unknown>).contributionDays : null;

                return (
                    Array.isArray(days) &&
                    days.every(
                        (day) =>
                            !!day &&
                            typeof day === 'object' &&
                            typeof (day as Record<string, unknown>).date === 'string' &&
                            typeof (day as Record<string, unknown>).contributionCount === 'number',
                    )
                );
            })
        );
    }
}
