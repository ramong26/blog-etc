import { ContentDetail } from '@/shared/ui/ContentPage';

interface PostsDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostsDetailPage({
  params,
}: PostsDetailPageProps) {
  const { id } = await params;
  return <ContentDetail kind="posts" slug={id} />;
}
