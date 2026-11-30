'use client';

import Link from 'next/link';

import { skipToken, useQuery } from '@tanstack/react-query';

import {
  contentQueryKeys,
  type ContentKind,
  type ContentSummary,
} from '@/shared/model/content';

interface ContentListProps {
  kind: ContentKind;
  limit?: number;
  selectedTag?: string;
}

export function ContentList({ kind, limit, selectedTag }: ContentListProps) {
  const { data: contentEntries = [] } = useQuery<
    ContentSummary[],
    Error,
    ContentSummary[]
  >({
    queryKey: contentQueryKeys.list(kind),
    queryFn: skipToken,
    staleTime: Infinity,
    select: (entries) => {
      const matchingEntries = selectedTag
        ? entries.filter((entry) => entry.tags.includes(selectedTag))
        : entries;
      return limit === undefined
        ? matchingEntries
        : matchingEntries.slice(0, limit);
    },
  });
  if (!contentEntries.length)
    return (
      <p className="border-y border-mist py-8 text-body text-ash">
        {selectedTag
          ? '선택한 태그에 해당하는 글이 없습니다.'
          : '아직 등록된 글이 없습니다.'}
      </p>
    );
  return (
    <div className="divide-y divide-mist border-y border-mist">
      {contentEntries.map((entry) => (
        <article key={entry.slug}>
          <Link
            href={`/${kind}/${entry.slug}`}
            className="group block py-6 focus-visible:outline-2 focus-visible:outline-signal-blue"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-subheading font-semibold text-graphite group-hover:text-signal-blue">
                {entry.title}
              </h2>
              {entry.date && (
                <time dateTime={entry.date} className="text-caption text-ash">
                  {entry.date}
                </time>
              )}
            </div>
            {entry.description && (
              <p className="mt-2 text-body leading-relaxed text-ash">
                {entry.description}
              </p>
            )}
            {entry.tags.length > 0 && (
              <p className="mt-3 text-caption text-ash">
                {entry.tags.map((tag) => `#${tag}`).join('  ')}
              </p>
            )}
          </Link>
        </article>
      ))}
    </div>
  );
}
