import Link from 'next/link';
import { notFound } from 'next/navigation';

import { evaluate } from '@mdx-js/mdx';
import * as runtime from 'react/jsx-runtime';

import { getContent, type ContentKind } from '@/shared/lib/content';

import { ContentFilters } from './ContentFilters';
import { ContentList } from './ContentList';

const labels: Record<ContentKind, string> = {
  posts: 'Posts',
  notes: 'Notes',
  projects: 'Projects',
};
export async function ContentIndex({ kind }: { kind: ContentKind }) {
  const entries = await getContent(kind);
  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-heading-sm font-semibold text-ink-black">
        # All {labels[kind]}
      </h1>
      {kind === 'posts' ? (
        <ContentFilters entries={entries} />
      ) : (
        <ContentList kind={kind} entries={entries} />
      )}
    </section>
  );
}
export async function ContentDetail({
  kind,
  slug,
}: {
  kind: ContentKind;
  slug: string;
}) {
  const entry = (await getContent(kind)).find((item) => item.slug === slug);
  if (!entry) notFound();
  const { default: Body } = await evaluate(entry.body, runtime);
  return (
    <article className="content-detail flex flex-col gap-8">
      <Link
        href={`/${kind}`}
        className="w-fit text-body text-ash hover:text-signal-blue"
      >
        ← All {labels[kind]}
      </Link>
      <header className="space-y-3 border-b border-mist pb-8">
        <h1 className="text-heading-sm font-semibold text-ink-black">
          {entry.title}
        </h1>
        {entry.description && (
          <p className="text-body text-ash">{entry.description}</p>
        )}
        {entry.date && (
          <time dateTime={entry.date} className="text-caption text-ash">
            {entry.date}
          </time>
        )}
      </header>
      <div className="mdx-body">
        <Body />
      </div>
    </article>
  );
}
