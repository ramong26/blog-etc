import Link from 'next/link';

import type { ContentSummary } from '../model/mdx-content';

interface ContentEntryLinkProps {
  entry: ContentSummary;
  href: string;
}

export function ContentEntryLink({ entry, href }: ContentEntryLinkProps) {
  return (
    <article>
      <Link
        href={href}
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
  );
}
