import type { Metadata } from 'next';

import { PostDetailPage } from '@/page/posts/ui/PostDetailPage';

import { contentMetadata } from '@/shared/lib/contentMetadata';

interface PostsDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PostsDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  return contentMetadata('posts', id);
}

export default async function PostsDetailPage({
  params,
}: PostsDetailPageProps) {
  const { id } = await params;

  return <PostDetailPage slug={id} />;
}
