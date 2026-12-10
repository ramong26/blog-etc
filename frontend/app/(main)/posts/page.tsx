import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

import { PostsPage } from '@/page/posts';
import { getContentSummaries } from '@/shared/lib/getMdxContent';
import { contentQueryKeys } from '@/shared/model/mdx-content';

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
