import Image from 'next/image';
import { useRouter } from 'next/navigation';

import { useQuery } from '@tanstack/react-query';

import { getPostListQuery } from '@/entities/post/api/useGetPostListQuery';
import { PostListRes } from '@/entities/post/model/posts-type';
import { SubTitle } from '@/shared/ui/SubTitle';

export default function RecentPostCardList() {
  const {
    data: recentPosts,
    isLoading,
    error,
  } = useQuery({
    ...getPostListQuery(),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return (
    <section
      className="flex flex-col gap-4"
      aria-labelledby="posts-title"
      aria-busy={isLoading}
    >
      <SubTitle id="posts-title" text="# Recent Posts" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {isLoading && <RecentPostCardListSkeleton />}

        {recentPosts?.length === 0 && !isLoading && (
          <div className="flex h-80 items-center justify-center rounded-xl border border-mist bg-paper text-ash">
            최근 작성된 블로그 글이 없어요
          </div>
        )}

        {error && !isLoading && (
          <div className="flex h-80 items-center justify-center rounded-xl border border-mist bg-paper p-4 text-ash">
            블로그 글을 불러오는 중 오류가 발생했어요
          </div>
        )}

        <RecentPostCardItem posts={recentPosts} />
      </div>
    </section>
  );
}

interface RecentPostCardItemProps {
  posts?: PostListRes[];
}
function RecentPostCardItem({ posts }: RecentPostCardItemProps) {
  const router = useRouter();

  return (
    <>
      {posts?.map((post) => (
        <article
          key={post.title}
          aria-label={`블로그 글: ${post.title}`}
          onClick={() => router.push(`/posts/${post.id}`)}
          className="group h-80 cursor-pointer overflow-hidden rounded-xl border border-mist bg-paper shadow-[0_1px_1px_rgba(0,0,0,0.08),0_4px_5px_rgba(0,0,0,0.05)]"
        >
          <div className="relative h-3/5 overflow-hidden border-b border-mist bg-linen">
            <Image
              src={post.thumbnail}
              alt={`${post.title} 대표 이미지`}
              role="img"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              aria-label={`${post.title} 대표 이미지`}
              className=""
              style={{ backgroundImage: `url(${post.thumbnail})` }}
            />
          </div>
          <div className="flex h-2/5 flex-col justify-between p-4">
            <div>
              <div className="mb-2 flex items-center justify-between gap-3 text-caption-sm text-ash">
                <time className="whitespace-nowrap">
                  {new Date(post.createdAt).toLocaleDateString()}
                </time>
                <ul className="flex gap-1.5 truncate" aria-label="태그">
                  {post.tags.map((tag) => (
                    <li key={tag}>#{tag}</li>
                  ))}
                </ul>
              </div>
              <h3 className="line-clamp-1 text-body font-semibold text-graphite transition-colors group-hover:text-signal-blue">
                {post.title}
              </h3>
            </div>
            <p className="line-clamp-2 truncate text-caption leading-relaxed text-ash">
              {post.description}
            </p>
          </div>
        </article>
      ))}
    </>
  );
}

function RecentPostCardListSkeleton() {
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
