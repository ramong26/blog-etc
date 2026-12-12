import Link from 'next/link';

import { cn } from '@/shared/lib/cn';
import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';
import type { ContentSummary } from '@/shared/model/mdx-content';
import { getPostCategory } from '@/shared/model/post-category';

interface PostCardProps {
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

export function PostCard({
  entry,
  href,
  heading: Heading = 'h3',
}: PostCardProps & { heading?: 'h2' | 'h3' }) {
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
        <Heading className="line-clamp-2 text-base leading-snug font-semibold tracking-tight text-ink-black group-hover:text-blue-700 sm:truncate sm:text-lg">
          {entry.title}
        </Heading>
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
