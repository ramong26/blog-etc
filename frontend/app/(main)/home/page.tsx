import { HomePage } from '@/page/home';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';

import { getContentSummaries } from '@/shared/lib/getMdxContent';
import { contentQueryKeys } from '@/shared/model/mdx-content';

export default async function Home() {
  const queryClient = new QueryClient();
  const [postResult, noteResult, projectResult] = await Promise.allSettled([
    getContentSummaries('posts'),
    getContentSummaries('notes'),
    getContentSummaries('projects'),
  ]);
  if (postResult.status === 'fulfilled')
    queryClient.setQueryData(contentQueryKeys.list('posts'), postResult.value);
  if (noteResult.status === 'fulfilled')
    queryClient.setQueryData(contentQueryKeys.list('notes'), noteResult.value);
  if (projectResult.status === 'fulfilled')
    queryClient.setQueryData(
      contentQueryKeys.list('projects'),
      projectResult.value,
    );
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage
        contentErrors={{
          posts: postResult.status === 'rejected',
          notes: noteResult.status === 'rejected',
          projects: projectResult.status === 'rejected',
        }}
      />
    </HydrationBoundary>
  );
}
