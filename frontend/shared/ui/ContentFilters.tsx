'use client';

import { useState } from 'react';

import { skipToken, useQuery } from '@tanstack/react-query';

import { contentQueryKeys, type ContentSummary } from '@/shared/model/content';

import { ContentList } from './ContentList';

export function ContentFilters() {
  const [selectedTag, setSelectedTag] = useState('');
  const { data: availableTags = [] } = useQuery<
    ContentSummary[],
    Error,
    string[]
  >({
    queryKey: contentQueryKeys.list('posts'),
    queryFn: skipToken,
    staleTime: Infinity,
    select: (entries) =>
      Array.from(new Set(entries.flatMap((entry) => entry.tags))).sort(),
  });
  return (
    <div className="flex flex-col gap-6">
      {availableTags.length > 0 && (
        <div aria-label="게시글 태그 필터" className="flex flex-wrap gap-4">
          <button
            type="button"
            aria-pressed={!selectedTag}
            onClick={() => setSelectedTag('')}
            className={
              !selectedTag ? 'font-semibold text-graphite' : 'text-ash'
            }
          >
            All
          </button>
          {availableTags.map((tag) => (
            <button
              type="button"
              key={tag}
              aria-pressed={selectedTag === tag}
              onClick={() => setSelectedTag(tag)}
              className={
                selectedTag === tag ? 'font-semibold text-graphite' : 'text-ash'
              }
            >
              {tag}
            </button>
          ))}
        </div>
      )}
      <ContentList kind="posts" selectedTag={selectedTag} />
    </div>
  );
}
