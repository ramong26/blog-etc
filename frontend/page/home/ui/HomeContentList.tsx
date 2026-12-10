'use client';

import { useContentSummaries } from '@/shared/hooks/useContentSummaries';
import type { ContentKind } from '@/shared/model/mdx-content';
import { ContentEntryLink } from '@/shared/ui';

interface HomeContentListProps {
  kind: ContentKind;
  limit: number;
}

export function HomeContentList({ kind, limit }: HomeContentListProps) {
  const contentEntries = useContentSummaries(kind).slice(0, limit);

  if (!contentEntries.length)
    return (
      <p role="status" className="border-y border-mist py-8 text-body text-ash">
        {kind === 'posts'
          ? '아직 발행된 글이 없어요.'
          : '아직 등록된 글이 없습니다.'}
      </p>
    );
  return (
    <div className="divide-y divide-mist border-y border-mist">
      {contentEntries.map((entry) => (
        <ContentEntryLink key={entry.slug} entry={entry} href={`/${kind}/${entry.slug}`} />
      ))}
    </div>
  );
}
