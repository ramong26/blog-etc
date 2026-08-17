import { CONTRIBUTION_COLORS } from './github-contribution.constants';

interface GetContributionColorParams {
  count: number;
  colors: string[];
}

export function getContributionColor({
  count,
  colors,
}: GetContributionColorParams) {
  if (count === 0) return '#ebedf0';

  const palette = colors.length ? colors : CONTRIBUTION_COLORS;
  const colorIndex = count >= 7 ? 3 : count >= 4 ? 2 : count >= 2 ? 1 : 0;

  return palette[Math.min(colorIndex, palette.length - 1)];
}
