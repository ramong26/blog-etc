'use client';

import Image from 'next/image';
import Link from 'next/link';

import { PostPageFilter } from '@/page/posts/model/post-page-filter.mock';
import { useQuery } from '@tanstack/react-query';

import { getPostListQuery } from '@/entities/post/api/useGetPostListQuery';
import { PostListRes } from '@/entities/post/model/posts-type';
import { cn } from '@/shared/lib/cn';

interface PostCardListProps {
  category?: PostPageFilter;
}
export function PostCardList({ category }: PostCardListProps) {
  const {
    data: postList = [],
    isLoading,
    error,
  } = useQuery(getPostListQuery());
  const filteredPostList = category
    ? postList.filter(
        (post) =>
          post.category === category.name || post.tags.includes(category.name),
      )
    : postList;

  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3"
      aria-busy={isLoading}
    >
      {isLoading && <PostCardItemSkeleton />}

      {error && !isLoading && (
        <div
          className={cn(
            'flex h-80 items-center justify-center rounded-xl text-ash',
            'sm:col-span-2 md:col-span-3',
          )}
        >
          블로그 글을 불러오는 중 오류가 발생했어요
        </div>
      )}

      {filteredPostList.length === 0 && !isLoading && !error && (
        <div
          className={cn(
            'flex h-80 items-center justify-center rounded-xl text-ash',
            'sm:col-span-2 md:col-span-3',
          )}
        >
          {category
            ? '선택한 카테고리에 해당하는 글이 없어요'
            : '작성된 블로그 글이 없어요'}
        </div>
      )}

      <PostCardItem filteredPostList={filteredPostList} />
    </div>
  );
}

interface PostCardItemProps {
  filteredPostList: PostListRes[];
}
export function PostCardItem({ filteredPostList }: PostCardItemProps) {
  return (
    <>
      {filteredPostList.map((post, index) => (
        <Link
          key={post.id}
          href={`/posts/${post.id}`}
          aria-label={`게시글: ${post.title}`}
          className="group block h-80 overflow-hidden rounded-xl border border-mist bg-paper shadow-[0_1px_1px_rgba(0,0,0,0.08),0_4px_5px_rgba(0,0,0,0.01)] transition-shadow duration-200 hover:shadow-[0_4px_12px_rgba(23,23,23,0.1)] focus-visible:ring-2 focus-visible:ring-signal-blue focus-visible:outline-none"
        >
          <article className="h-full">
            <div className="relative h-3/5 overflow-hidden border-b border-mist bg-linen">
              <Image
                src={post.thumbnail}
                alt={`${post.title} 대표 이미지`}
                fill
                loading={index === 0 ? 'eager' : 'lazy'}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex h-2/5 flex-col justify-between p-4">
              <div>
                <div className="mb-2 flex items-center justify-between gap-3 text-caption-sm text-ash">
                  <time dateTime={post.createdAt} className="whitespace-nowrap">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </time>
                  <ul
                    className="flex min-w-0 gap-1.5 overflow-hidden"
                    aria-label="태그"
                  >
                    {post.tags.map((tag) => (
                      <li key={tag} className="shrink-0">
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <h2 className="line-clamp-1 text-body font-semibold text-graphite transition-colors group-hover:text-signal-blue">
                  {post.title}
                </h2>
              </div>
              <p className="line-clamp-2 text-caption leading-relaxed text-ash">
                {post.description}
              </p>
            </div>
          </article>
        </Link>
      ))}
    </>
  );
}
export function PostCardItemSkeleton() {
  return (
    <>
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          className="h-80 animate-pulse overflow-hidden rounded-xl border border-mist bg-paper"
        >
          <div className="h-3/5 bg-linen" />
          <div className="flex h-2/5 flex-col justify-between p-4">
            <div className="space-y-3">
              <div className="h-3 w-2/3 rounded bg-mist" />
              <div className="h-5 w-4/5 rounded bg-mist" />
            </div>
            <div className="h-3 w-full rounded bg-mist" />
          </div>
        </div>
      ))}
    </>
  );
}
