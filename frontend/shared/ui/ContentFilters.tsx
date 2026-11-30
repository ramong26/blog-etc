'use client';

import { useState } from 'react';

import type { ContentEntry } from '@/shared/lib/content';

import { ContentList } from './ContentList';

export function ContentFilters({ entries }: { entries: ContentEntry[] }) {
  const [selected, setSelected] = useState('');
  const tags = Array.from(
    new Set(entries.flatMap((entry) => entry.tags)),
  ).sort();
  const filtered = selected
    ? entries.filter((entry) => entry.tags.includes(selected))
    : entries;
  return (
    <div className="flex flex-col gap-6">
      {tags.length > 0 && (
        <div aria-label="게시글 태그 필터" className="flex flex-wrap gap-4">
          <button
            type="button"
            aria-pressed={!selected}
            onClick={() => setSelected('')}
            className={!selected ? 'font-semibold text-graphite' : 'text-ash'}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              type="button"
              key={tag}
              aria-pressed={selected === tag}
              onClick={() => setSelected(tag)}
              className={
                selected === tag ? 'font-semibold text-graphite' : 'text-ash'
              }
            >
              {tag}
            </button>
          ))}
        </div>
      )}
      <ContentList kind="posts" entries={filtered} />
    </div>
  );
}
