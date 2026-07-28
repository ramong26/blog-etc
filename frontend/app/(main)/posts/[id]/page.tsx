import { PostsDetailPage } from '@/page/posts-detail';

interface PostsDetailProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function PostsDetail({ params }: PostsDetailProps) {
  const resolvedParams = await params;
  return <PostsDetailPage id={resolvedParams.id} />;
}
