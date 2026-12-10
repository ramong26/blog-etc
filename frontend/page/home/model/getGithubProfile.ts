import 'server-only';

import { unstable_cache } from 'next/cache';

import type { GithubProfileData } from './github-type';
import { isContributionDay, isRecord } from './github-validation';

export const githubUsername = process.env.GITHUB_USERNAME?.trim() || 'ramong26';
export const githubProfileUrl = `https://github.com/${encodeURIComponent(githubUsername)}`;

const githubProfileQuery = `
  query BlogProfile($login: String!) {
    user(login: $login) {
      login
      avatarUrl
      contributionsCollection {
        contributionCalendar {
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
`;

const getDailyProfile = unstable_cache(
  async (login: string): Promise<GithubProfileData> => {
    const token = process.env.GITHUB_TOKEN?.trim();
    if (!token) throw new Error('GitHub token is unavailable');

    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: githubProfileQuery, variables: { login } }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) throw new Error('GitHub GraphQL request failed');

    const result: unknown = await response.json();
    const data = isRecord(result) ? result.data : undefined;
    const user = isRecord(data) ? data.user : undefined;
    if (!isRecord(user) || typeof user.login !== 'string')
      throw new Error('Invalid GitHub profile');

    const collection = user.contributionsCollection;
    const calendar = isRecord(collection) ? collection.contributionCalendar : undefined;
    if (
      !isRecord(calendar) ||
      typeof calendar.totalContributions !== 'number' ||
      !Number.isSafeInteger(calendar.totalContributions) ||
      calendar.totalContributions < 0 ||
      !Array.isArray(calendar.weeks) ||
      calendar.weeks.length === 0
    ) {
      throw new Error('Invalid GitHub contribution calendar');
    }

    const weeks = calendar.weeks.map((week: unknown) => {
      if (
        !isRecord(week) ||
        !Array.isArray(week.contributionDays) ||
        week.contributionDays.length === 0 ||
        !week.contributionDays.every(isContributionDay)
      ) {
        throw new Error('Invalid GitHub contribution week');
      }
      return week.contributionDays;
    });

    return {
      username: user.login,
      avatarUrl:
        typeof user.avatarUrl === 'string' &&
        user.avatarUrl.startsWith('https://avatars.githubusercontent.com/')
          ? user.avatarUrl
          : '',
      contributions: { total: calendar.totalContributions, weeks },
    };
  },
  ['blog-github-profile'],
  { revalidate: 24 * 60 * 60 },
);

export async function getGithubProfile(): Promise<GithubProfileData | null> {
  if (!process.env.GITHUB_TOKEN?.trim()) return null;

  try {
    return await getDailyProfile(githubUsername);
  } catch {
    return null;
  }
}
