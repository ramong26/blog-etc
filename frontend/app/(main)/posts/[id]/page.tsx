import { ContentDetail } from '@/shared/ui/ContentPage';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ContentDetail kind="posts" slug={id} />;
}
