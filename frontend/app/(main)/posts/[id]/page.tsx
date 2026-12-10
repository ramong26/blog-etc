import { PostDetailPage } from '@/page/posts/ui/PostDetailPage';

interface PostsDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostsDetailPage({
  params,
}: PostsDetailPageProps) {
  const { id } = await params;
  return <PostDetailPage slug={id} />;
}
