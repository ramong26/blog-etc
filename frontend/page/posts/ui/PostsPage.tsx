'use client';

import { useState } from 'react';

import { PostCardList } from '@/widgets/post-list';
import { cn } from '@/shared/lib/cn';
import { Title } from '@/shared/ui/Title';

import {
  POST_PAGE_FILTER_MOCK,
  PostPageFilter,
} from '../model/post-page-filter.mock';

export function PostsPage() {
  const [selectedFilter, setSelectedFilter] = useState<PostPageFilter>(
    POST_PAGE_FILTER_MOCK[0],
  );
  const selectedCategory =
    selectedFilter === POST_PAGE_FILTER_MOCK[0] ? undefined : selectedFilter;

  return (
    <div className="flex flex-col gap-20">
      <section
        className="flex flex-col gap-4"
        aria-labelledby="all-posts-title"
      >
        <div className="flex flex-col gap-10">
          <Title id="all-posts-title" text="# All Posts" />

          <nav
            aria-label="게시글 카테고리"
            role="tablist"
            className="flex gap-6"
          >
            {POST_PAGE_FILTER_MOCK.map((filter) => {
              const isSelected = selectedFilter === filter;

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedFilter(filter)}
                  className={cn(
                    'relative shrink-0 cursor-pointer py-1 pb-3 text-subheading transition-colors',
                    'focus-visible:ring-2 focus-visible:ring-signal-blue focus-visible:outline-none',
                    'after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:origin-left after:bg-twilight after:transition-transform',
                    isSelected
                      ? 'font-semibold text-graphite after:scale-x-100'
                      : 'font-medium text-ash after:scale-x-0 hover:text-graphite hover:after:scale-x-100',
                  )}
                >
                  {filter.name}
                </button>
              );
            })}
          </nav>
        </div>

        <PostCardList category={selectedCategory} />
      </section>
    </div>
  );
}
