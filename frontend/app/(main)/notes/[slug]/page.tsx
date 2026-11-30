import { ContentDetail } from '@/shared/ui/ContentPage';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ContentDetail kind="notes" slug={slug} />;
}
