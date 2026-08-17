import Link from 'next/link';

import type { GithubProfileOverviewRes } from '@/entities/github/model/github-type';
import { cn } from '@/shared/lib/cn';

import { contributionDateFormatter } from '../model/contributionDateFormatter';
import { getContributionColor } from '../model/getContributionColor';
import {
  CONTRIBUTION_COLORS,
  MONTH_NAMES,
} from '../model/github-contribution.constants';

interface GithubContributionGraphProps {
  contributions?: GithubProfileOverviewRes['contributions'];
}

export function GithubContributionGraph({
  contributions,
}: GithubContributionGraphProps) {
  if (!contributions) return null;

  const weeks = Array.from(
    { length: Math.ceil(contributions.weekly.days.length / 7) },
    (_, index) => contributions.weekly.days.slice(index * 7, index * 7 + 7),
  );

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
                key={week[0]?.date ?? index}
                className="w-2.75 flex-none text-caption-sm leading-none text-ash"
              >
                {showMonth ? MONTH_NAMES[month] : ''}
              </span>
            );
          })}
        </div>

        <Link
          href={`https://github.com/ramong26`}
          className="grid grid-flow-col grid-rows-7 gap-0.75"
          role="grid"
          aria-label={`${contributions.total}개의 GitHub 기여`}
        >
          {contributions.weekly.days.map((day, index) => (
            <span
              key={day.date}
              className="group relative h-2.75 w-2.75"
              role="gridcell"
              aria-label={`${day.date}: ${day.contributionCount} contributions`}
            >
              <span
                className="block h-full w-full border border-black/5"
                style={{
                  backgroundColor: getContributionColor({
                    count: day.contributionCount,
                    colors: CONTRIBUTION_COLORS,
                  }),
                }}
              />
              <span
                className={cn(
                  `pointer-events-none absolute bottom-5 z-10 rounded-lg bg-ink-black px-3 py-2 text-caption font-semibold whitespace-nowrap text-paper opacity-0 shadow-sm transition-opacity duration-100 ease-out`,
                  `motion-reduce:transition-none`,
                  `group-hover:opacity-100 ${
                    index < 70
                      ? 'left-0'
                      : index >= contributions.weekly.days.length - 70
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2'
                  }`,
                )}
              >
                {day.contributionCount} contributions on{' '}
                {contributionDateFormatter.format(new Date(day.date))}
              </span>
            </span>
          ))}
        </Link>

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
