import { HomePage } from '@/page/home';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';

import { pageMetadata } from '@/shared/lib/contentMetadata';
import { getContentSummaries } from '@/shared/lib/getMdxContent';
import { contentQueryKeys } from '@/shared/model/mdx-content';

export const metadata = pageMetadata(
  '홈',
  '최근 개발 글과 노트, 직접 만든 프로젝트를 한곳에서 살펴보세요.',
  '/home',
);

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
