import Link from 'next/link';
import { notFound } from 'next/navigation';

import { evaluate } from '@mdx-js/mdx';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import * as runtime from 'react/jsx-runtime';

import { getContent, getContentSummaries } from '@/shared/lib/content';
import { contentQueryKeys, type ContentKind } from '@/shared/model/content';

import { ContentFilters } from './ContentFilters';
import { ContentList } from './ContentList';

const contentLabels: Record<ContentKind, string> = {
  posts: 'Posts',
  notes: 'Notes',
  projects: 'Projects',
};
interface ContentIndexProps {
  kind: ContentKind;
}
interface ContentDetailProps {
  kind: ContentKind;
  slug: string;
}

export async function ContentIndex({ kind }: ContentIndexProps) {
  const queryClient = new QueryClient();
  const [contentResult] = await Promise.allSettled([getContentSummaries(kind)]);
  if (contentResult.status === 'fulfilled')
    queryClient.setQueryData(contentQueryKeys.list(kind), contentResult.value);
  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-heading-sm font-semibold text-ink-black">
        # All {contentLabels[kind]}
      </h1>
      {contentResult.status === 'rejected' ? (
        <p role="alert" className="border-y border-mist py-8 text-ash">
          콘텐츠를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
        </p>
      ) : (
        <HydrationBoundary state={dehydrate(queryClient)}>
          {kind === 'posts' ? <ContentFilters /> : <ContentList kind={kind} />}
        </HydrationBoundary>
      )}
    </section>
  );
}
export async function ContentDetail({ kind, slug }: ContentDetailProps) {
  const contentEntries = await getContent(kind);
  const contentEntry = contentEntries.find((entry) => entry.slug === slug);
  if (!contentEntry) notFound();
  const { default: ContentBody } = await evaluate(contentEntry.body, runtime);
  return (
    <article className="content-detail flex flex-col gap-8">
      <Link
        href={`/${kind}`}
        className="w-fit text-body text-ash hover:text-signal-blue"
      >
        ← All {contentLabels[kind]}
      </Link>
      <header className="space-y-3 border-b border-mist pb-8">
        <h1 className="text-heading-sm font-semibold text-ink-black">
          {contentEntry.title}
        </h1>
        {contentEntry.description && (
          <p className="text-body text-ash">{contentEntry.description}</p>
        )}
        {contentEntry.date && (
          <time dateTime={contentEntry.date} className="text-caption text-ash">
            {contentEntry.date}
          </time>
        )}
      </header>
      <div className="mdx-body">
        <ContentBody />
      </div>
    </article>
  );
}
