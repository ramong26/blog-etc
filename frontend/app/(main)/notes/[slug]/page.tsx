import { ContentDetail } from '@/shared/ui/ContentPage';

interface NotesDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function NotesDetailPage({
  params,
}: NotesDetailPageProps) {
  const { slug } = await params;
  return <ContentDetail kind="notes" slug={slug} />;
}
