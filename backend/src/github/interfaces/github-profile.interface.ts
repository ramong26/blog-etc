export interface GithubProfileOverviewRes {
    username: string;
    avatarUrl: string;
    profileUrl: string;
    contributions: {
        colors: string[];
        total: number;
        weekly: {
            total: number;
            days: Array<{
                date: string;
                contributionCount: number;
            }>;
        };
    };
}

export interface GithubUserRes {
    login: string;
    avatar_url: string;
    html_url: string;
}

export interface GithubContributionsRes {
    data: {
        user: {
            contributionsCollection: {
                contributionCalendar: {
                    colors: string[];
                    totalContributions: number;
                    weeks: Array<{
                        contributionDays: Array<{
                            date: string;
                            contributionCount: number;
                        }>;
                    }>;
                };
            };
        };
    };
}
