import Link from 'next/link';

import type { ContentEntry, ContentKind } from '@/shared/lib/content';

export function ContentList({
  kind,
  entries,
}: {
  kind: ContentKind;
  entries: ContentEntry[];
}) {
  if (!entries.length)
    return (
      <p className="border-y border-mist py-8 text-body text-ash">
        아직 등록된 글이 없습니다.
      </p>
    );
  return (
    <div className="divide-y divide-mist border-y border-mist">
      {entries.map((entry) => (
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
