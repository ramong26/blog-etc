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
