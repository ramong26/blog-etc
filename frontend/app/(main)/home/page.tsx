import { HomePage } from '@/page/home';
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';

import { getGithubProfileOverviewQuery } from '@/entities/github';
import { getMemoListQuery } from '@/entities/memo';
import { getPostListQuery } from '@/entities/post';
import { getProjectListQuery } from '@/entities/project';

export const revalidate = 300;

export default async function Home() {
  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.fetchQuery(getGithubProfileOverviewQuery()),
    queryClient.fetchQuery(getPostListQuery()),
    queryClient.fetchQuery(getMemoListQuery()),
    queryClient.fetchQuery(getProjectListQuery()),
  ]);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage />
    </HydrationBoundary>
  );
}
