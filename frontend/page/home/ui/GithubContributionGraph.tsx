import { cn } from '@/shared/lib/cn';

import { contributionDateFormatter } from '../model/contributionDateFormatter';
import { getContributionColor } from '../model/getContributionColor';
import type { GithubProfileData } from '../model/github-type';
import {
  CONTRIBUTION_COLORS,
  MONTH_NAMES,
} from '../model/github-contribution.constants';

interface GithubContributionGraphProps {
  contributions: GithubProfileData['contributions'];
}

export function GithubContributionGraph({
  contributions,
}: GithubContributionGraphProps) {
  const { weeks } = contributions;

  return (
    <section className="w-full" aria-label="GitHub 기여 내역">
      <div className="z-10 -mt-10 overflow-x-auto pt-10">
        <div className="mb-2 flex gap-0.75">
          {weeks.map((week, index) => {
            const month = Number(week[0]?.date.slice(5, 7)) - 1;
            const previousMonth = Number(
              weeks[index - 1]?.[0]?.date.slice(5, 7),
            );
            const showMonth = index === 0 || month + 1 !== previousMonth;

            return (
              <span
                key={week[0].date}
                className="w-2.75 flex-none text-caption-sm leading-none text-ash"
              >
                {showMonth ? MONTH_NAMES[month] : ''}
              </span>
            );
          })}
        </div>

        <div
          className="flex gap-0.75"
          role="group"
          aria-label={`${contributions.total}개의 GitHub 기여`}
        >
          {weeks.map((week, weekIndex) => (
            <div
              key={week[0].date}
              className="grid w-2.75 shrink-0 grid-rows-7 gap-0.75"
            >
              {week.map((day) => (
                <span
                  key={day.date}
                  className="group relative h-2.75 w-2.75"
                  style={{ gridRow: new Date(day.date).getUTCDay() + 1 }}
                  role="img"
                  aria-label={`${day.date}: ${day.contributionCount} contributions`}
                >
                  <span
                    className="block h-full w-full rounded-xs border border-black/5"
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

        <div className="mt-3 flex items-center justify-between text-caption-sm tracking-[0.14em] text-ash uppercase">
          <span>
            <strong className="font-semibold text-graphite">
              {contributions.total.toLocaleString('en-US')}
            </strong>{' '}
            contributions
          </span>
          <div
            className="flex items-center gap-1 text-caption-sm"
            aria-label="기여도 범례"
          >
            <span className="mr-1">Less</span>
            <span className="h-2.75 w-2.75 bg-[#ebedf0]" />
            {CONTRIBUTION_COLORS.map((color) => (
              <span
                key={color}
                className="h-2.75 w-2.75"
                style={{ backgroundColor: color }}
              />
            ))}
            <span className="ml-1">More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
