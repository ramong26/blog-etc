import type { GithubContributionDay } from './github-type';

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function isContributionDay(value: unknown): value is GithubContributionDay {
  return (
    isRecord(value) &&
    typeof value.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
    Number.isFinite(Date.parse(value.date)) &&
    typeof value.contributionCount === 'number' &&
    Number.isSafeInteger(value.contributionCount) &&
    value.contributionCount >= 0
  );
}
