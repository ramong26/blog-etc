'use client';

import Link from 'next/link';

import { useContentSummaries } from '@/shared/hooks/useContentSummaries';
import { cn } from '@/shared/lib/cn';
import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';
import type { ContentKind, ContentSummary } from '@/shared/model/mdx-content';
import { getPostCategory } from '@/shared/model/post-category';

interface HomeContentListProps {
  kind: ContentKind;
  limit: number;
}

interface HomeEntryProps {
  entry: ContentSummary;
  href: string;
}

const entryFocus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700';

const tileColors = ['#dbeafe', '#bfdbfe', '#93c5fd', '#3b82f6'];
const tilePattern = [
  0, 3, 0, 1, 0, 3, 0, 1, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0, 2, 1, 1, 2, 0, 0, 1, 3,
  3, 2, 2, 2, 0, 0, 1, 2, 2, 0, 2, 2, 1, 1, 2, 0, 2, 2, 1, 1, 1, 0, 2, 1,
];

function HomePost({ entry, href }: HomeEntryProps) {
  const category = getPostCategory(entry.category);

  return (
    <Link
      href={href}
      className={cn('group flex gap-3.5 py-5 sm:gap-6', entryFocus)}
    >
      <div
        aria-hidden="true"
        className="grid w-[clamp(5.25rem,24vw,11rem)] shrink-0 grid-cols-10 content-center gap-0.5 rounded-[10px] border border-blue-100 bg-blue-50 px-2 sm:px-4"
      >
        {tilePattern.map((color, index) => (
          <span
            key={index}
            className="aspect-square rounded-xs group-hover:brightness-95 motion-safe:transition-colors"
            style={{ backgroundColor: tileColors[color] }}
          />
        ))}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span
            className={cn(
              'rounded-full px-2 py-[5px] text-[11px] leading-none font-semibold tracking-wide uppercase',
              category === 'etc'
                ? 'bg-[#eef1ed] text-charcoal'
                : 'bg-blue-100 text-blue-700',
            )}
          >
            {category}
          </span>
          {entry.date && (
            <time
              className={'shrink-0 text-xs font-medium text-ash tabular-nums'}
              dateTime={entry.date}
            >
              {formatDateWithDots(entry.date)}
            </time>
          )}
        </div>
        <h3 className="line-clamp-2 text-base leading-snug font-semibold tracking-tight text-ink-black group-hover:text-blue-700 sm:truncate sm:text-lg">
          {entry.title}
        </h3>
        {entry.description && (
          <p className="line-clamp-1 text-body-sm leading-relaxed text-ash sm:line-clamp-2">
            {entry.description}
          </p>
        )}
        {entry.tags.length > 0 && (
          <p className="line-clamp-1 text-caption leading-relaxed break-all text-ash">
            {entry.tags.map((tag) => `#${tag}`).join('  ')}
          </p>
        )}
      </div>
    </Link>
  );
}

function HomeMemo({ entry, href }: HomeEntryProps) {
  const monthAndDay = entry.date.replace(/^\d{4}-(\d{2})-(\d{2})$/, '$1.$2');

  return (
    <Link
      href={href}
      className={cn(
        'group relative flex min-h-40 flex-col gap-2 overflow-hidden rounded-sm border border-mist bg-paper p-3.5 hover:border-fog sm:aspect-[4/5] sm:p-4',
        entryFocus,
      )}
    >
      <h3 className="line-clamp-2 text-body-sm leading-snug font-bold break-words text-blue-700 group-hover:text-blue-900 sm:truncate">
        {entry.title}
      </h3>
      {entry.description && (
        <p className="line-clamp-4 text-caption leading-relaxed break-words text-charcoal sm:line-clamp-5">
          {entry.description}
        </p>
      )}
      {entry.date && (
        <time
          className="mt-auto text-[11px] font-medium text-ash tabular-nums"
          dateTime={entry.date}
        >
          {monthAndDay}
        </time>
      )}
      <span
        aria-hidden="true"
        className="absolute right-0 bottom-0 size-[18px] rounded-tl-[3px] bg-[linear-gradient(315deg,var(--color-parchment)_50%,var(--color-mist)_50%)]"
      />
    </Link>
  );
}

function HomeProject({ entry, href }: HomeEntryProps) {
  const yearAndMonth = entry.date.replace(/^(\d{4})-(\d{2})-\d{2}$/, '$1.$2');

  return (
    <Link
      href={href}
      className={cn(
        'group flex flex-col overflow-hidden rounded-[14px] border border-mist bg-paper hover:border-fog hover:shadow-md motion-safe:transition motion-safe:hover:-translate-y-0.5',
        entryFocus,
      )}
    >
      <div
        aria-hidden="true"
        className="grid aspect-[16/10] place-items-center bg-[#eef1ed] text-5xl font-semibold tracking-tight text-ash/45"
      >
        {entry.title.trim().slice(0, 1).toUpperCase()}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 border-t border-mist p-4 sm:px-5 sm:py-[18px]">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-subheading leading-snug font-bold break-words text-ink-black group-hover:text-blue-700">
            {entry.title}
          </h3>
          <span
            aria-hidden="true"
            className="shrink-0 text-lg leading-snug text-ash group-hover:text-blue-700"
          >
            ↗
          </span>
        </div>
        {entry.description && (
          <p className="line-clamp-2 text-sm leading-relaxed break-words text-ash">
            {entry.description}
          </p>
        )}
        {(entry.tags.length > 0 || entry.date) && (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
            {entry.tags.length > 0 && (
              <ul className="flex min-w-0 flex-wrap gap-1.5">
                {entry.tags.map((tag, index) => (
                  <li
                    key={`${index}-${tag}`}
                    className="rounded-md bg-blue-50 px-2 py-1.5 text-xs leading-none font-medium break-all text-blue-700"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            {entry.date && (
              <time
                className={cn(
                  'shrink-0 text-xs font-medium text-ash tabular-nums',
                  'ml-auto',
                )}
                dateTime={entry.date}
              >
                {yearAndMonth}
              </time>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}

const entryLayouts = {
  posts: {
    Entry: HomePost,
    className: 'divide-y divide-mist border-y border-mist',
  },
  notes: {
    Entry: HomeMemo,
    className: 'grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4 sm:gap-4',
  },
  projects: { Entry: HomeProject, className: 'grid gap-5 pt-2 sm:grid-cols-2' },
};

export function HomeContentList({ kind, limit }: HomeContentListProps) {
  const contentEntries = useContentSummaries(kind).slice(0, limit);

  if (!contentEntries.length)
    return (
      <p
        role="status"
        className="rounded-lg border border-mist bg-linen px-4 py-6 text-body-sm text-ash"
      >
        {kind === 'posts'
          ? '아직 발행된 글이 없어요.'
          : '아직 등록된 글이 없습니다.'}
      </p>
    );
  const { Entry, className } = entryLayouts[kind];

  return (
    <ul className={className}>
      {contentEntries.map((entry) => (
        <li
          key={entry.slug}
          className={kind === 'projects' ? 'grid min-w-0' : 'min-w-0'}
        >
          <Entry entry={entry} href={`/${kind}/${entry.slug}`} />
        </li>
      ))}
    </ul>
  );
}
