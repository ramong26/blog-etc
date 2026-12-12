import { cn } from '@/shared/lib/cn';

import { contributionDateFormatter } from '../model/contributionDateFormatter';
import { getContributionColor } from '../model/getContributionColor';
import {
  CONTRIBUTION_COLORS,
  MONTH_NAMES,
} from '../model/github-contribution.constants';
import type { GithubProfileData } from '../model/github-type';

interface GithubContributionGraphProps {
  contributions: GithubProfileData['contributions'];
}

export function GithubContributionGraph({
  contributions,
}: GithubContributionGraphProps) {
  const { weeks } = contributions;

  return (
    <section className="hidden sm:block" aria-label="GitHub 기여 내역">
      <div className="mb-3 flex items-center justify-between gap-4 text-caption text-ash">
        <p>
          <strong className="font-semibold text-graphite">
            {contributions.total.toLocaleString('en-US')}
          </strong>{' '}
          contributions in the last year
        </p>
        <div
          className="flex items-center gap-1 text-caption-sm"
          aria-label="기여도 범례"
        >
          <span className="mr-1">Less</span>
          <span className="size-2.5 rounded-xs bg-[#ebedf0]" />
          {CONTRIBUTION_COLORS.map((color) => (
            <span
              key={color}
              className="size-2.5 rounded-xs"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="ml-1">More</span>
        </div>
      </div>

      <div className="mb-1.5 flex gap-0.75" aria-hidden="true">
        {weeks.map((week, index) => {
          const firstDate = week[0].date;
          const month = Number(firstDate.slice(5, 7));
          const previousMonth = Number(weeks[index - 1]?.[0]?.date.slice(5, 7));
          const showMonth =
            index === 0
              ? Number(firstDate.slice(8, 10)) <= 15
              : index <= weeks.length - 3 && month !== previousMonth;

          return (
            <span
              key={firstDate}
              className="min-w-0 flex-1 text-[11px] leading-none whitespace-nowrap text-ash"
            >
              {showMonth ? MONTH_NAMES[month - 1] : ''}
            </span>
          );
        })}
      </div>

      <div
        className="flex gap-0.75"
        role="group"
        aria-label="일별 GitHub 기여 내역"
      >
        {weeks.map((week, weekIndex) => (
          <div
            key={week[0].date}
            className="grid min-w-0 flex-1 grid-cols-1 grid-rows-7 gap-0.75"
          >
            {week.map((day) => (
              <span
                key={day.date}
                className="group relative aspect-square w-full"
                style={{ gridRow: new Date(day.date).getUTCDay() + 1 }}
                role="img"
                aria-label={`${day.date}: ${day.contributionCount} contributions`}
              >
                <span
                  className="block size-full rounded-xs"
                  style={{
                    backgroundColor: getContributionColor({
                      count: day.contributionCount,
                      colors: CONTRIBUTION_COLORS,
                    }),
                  }}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute bottom-5 z-10 rounded-lg bg-ink-black px-3 py-2 text-caption font-semibold whitespace-nowrap text-paper opacity-0 shadow-sm transition-opacity duration-100 ease-out group-hover:opacity-100 motion-reduce:transition-none',
                    weekIndex < 10
                      ? 'left-0'
                      : weekIndex >= weeks.length - 10
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2',
                  )}
                >
                  {day.contributionCount} contributions on{' '}
                  {contributionDateFormatter.format(new Date(day.date))}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
