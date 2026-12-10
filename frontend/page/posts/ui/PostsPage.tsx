'use client';

import { useState } from 'react';

import { useContentSummaries } from '@/shared/hooks/useContentSummaries';
import { ContentEntryLink } from '@/shared/ui';

import { getPostCategory } from '../model/getPostCategory';
import { postCategories, type PostCategory } from '../model/post-category';

const categoryOptions = [
  { value: undefined, label: 'All' },
  ...postCategories,
];

interface PostsPageProps {
  hasLoadError: boolean;
}

export function PostsPage({ hasLoadError }: PostsPageProps) {
  const [category, setCategory] = useState<PostCategory>();
  const posts = useContentSummaries('posts');
  const visiblePosts = category
    ? posts.filter((post) => getPostCategory(post.category) === category)
    : posts;

  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-heading-sm font-semibold text-ink-black">Posts</h1>
      {hasLoadError ? (
        <p role="alert" className="border-y border-mist py-8 text-ash">
          콘텐츠를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
        </p>
      ) : (
        <div className="flex flex-col gap-6">
          <div role="group" aria-label="게시글 분야" className="flex flex-wrap gap-2">
            {categoryOptions.map(({ value, label }) => (
              <button
                key={label}
                type="button"
                aria-pressed={category === value}
                onClick={() => setCategory(value)}
                className="min-h-11 rounded-lg border border-transparent px-3 text-body text-ash hover:text-ink-black focus-visible:outline-2 focus-visible:outline-signal-blue aria-pressed:border-mist aria-pressed:bg-linen aria-pressed:font-semibold aria-pressed:text-ink-black"
              >
                {label}
              </button>
            ))}
          </div>
          {visiblePosts.length === 0 ? (
            <p
              role="status"
              className="border-y border-mist py-8 text-body text-ash"
            >
              {category
                ? '이 분야에는 아직 발행된 글이 없어요.'
                : '아직 발행된 글이 없어요.'}
            </p>
          ) : (
            <div className="divide-y divide-mist border-y border-mist">
              {visiblePosts.map((post) => (
                <ContentEntryLink
                  key={post.slug}
                  entry={post}
                  href={`/posts/${post.slug}`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
