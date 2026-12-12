import Link from 'next/link';
import { notFound } from 'next/navigation';

import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';
import { getContentEntries } from '@/shared/lib/getMdxContent';
import { MdxBody } from '@/shared/ui/MdxBody';

interface NoteDetailPageProps {
  slug: string;
}

export async function NoteDetailPage({ slug }: NoteDetailPageProps) {
  const entries = await getContentEntries('notes');
  const index = entries.findIndex((item) => item.slug === slug);
  const entry = entries[index];

  if (!entry) notFound();

  const previous = index >= 0 ? entries[index + 1] : undefined;
  const next = index > 0 ? entries[index - 1] : undefined;

  return (
    <div id="note-detail" className="mx-auto max-w-[672px] break-keep">
      <Link
        href="/notes"
        className="inline-flex min-h-11 w-fit items-center gap-1.5 text-15 font-medium text-ash hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span aria-hidden="true">←</span> All Notes
      </Link>
      <article>
        <header className="flex flex-col gap-3 border-b border-mist pt-6 pb-8">
          {entry.date && (
            <time
              dateTime={entry.date}
              className="text-12 font-medium text-ash tabular-nums"
            >
              {formatDateWithDots(entry.date)}
            </time>
          )}
          <h1 className="text-27 font-bold wrap-anywhere text-ink-black sm:text-30">
            {entry.title}
          </h1>
          {entry.description && (
            <p className="text-15 text-ash">{entry.description}</p>
          )}
        </header>
        <div className="mdx-body pt-8 text-18 text-graphite [interpolate-size:allow-keywords] [&_details::details-content]:h-0 [&_details::details-content]:overflow-hidden [&_details::details-content]:transition-[height,content-visibility] [&_details::details-content]:[transition-behavior:allow-discrete] [&_details::details-content]:duration-300 motion-reduce:[&_details::details-content]:duration-0 [&_details[open]::details-content]:h-auto">
          <MdxBody source={entry.body} />
        </div>
      </article>
      <nav
        aria-label="다른 메모"
        className="mt-14 grid grid-cols-2 gap-3 border-t border-mist pt-6 sm:gap-6"
      >
        <div className="min-w-0">
          {previous ? (
            <Link
              href={`/notes/${previous.slug}`}
              className="group flex flex-col gap-1 py-1.5 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              <span className="text-12 font-medium text-ash">← 이전 메모</span>
              <span className="text-15 font-semibold wrap-anywhere text-ink-black group-hover:text-blue-700">
                {previous.title}
              </span>
            </Link>
          ) : (
            <div className="flex flex-col gap-1 py-1.5">
              <span className="text-12 font-medium text-ash">← 이전 메모</span>
              <span className="text-15 font-semibold text-fog">없음</span>
            </div>
          )}
        </div>
        <div className="min-w-0 text-right">
          {next ? (
            <Link
              href={`/notes/${next.slug}`}
              className="group flex flex-col gap-1 py-1.5 focus-visible:outline-2 focus-visible:outline-blue-700"
            >
              <span className="text-12 font-medium text-ash">다음 메모 →</span>
              <span className="text-15 font-semibold wrap-anywhere text-ink-black group-hover:text-blue-700">
                {next.title}
              </span>
            </Link>
          ) : (
            <div className="flex flex-col gap-1 py-1.5">
              <span className="text-12 font-medium text-ash">다음 메모 →</span>
              <span className="text-15 font-semibold text-fog">없음</span>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
