export interface GithubContributionDay {
  date: string;
  contributionCount: number;
}

export interface GithubProfileData {
  username: string;
  avatarUrl: string;
  contributions: {
    total: number;
    weeks: GithubContributionDay[][];
  };
}
