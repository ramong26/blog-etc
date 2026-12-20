import { PostsPage } from '@/page/posts';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';

import { pageMetadata } from '@/shared/lib/contentMetadata';
import { getContentSummaries } from '@/shared/lib/getMdxContent';
import { contentQueryKeys } from '@/shared/model/mdx-content';

export const metadata = pageMetadata(
  '게시글',
  '개발 중 만난 문제와 해결 과정, 기술 실험 결과를 정리합니다.',
  '/posts',
);

export default async function Page() {
  const queryClient = new QueryClient();
  const [posts] = await Promise.allSettled([getContentSummaries('posts')]);

  if (posts.status === 'fulfilled') {
    queryClient.setQueryData(contentQueryKeys.list('posts'), posts.value);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostsPage hasLoadError={posts.status === 'rejected'} />
    </HydrationBoundary>
  );
}
