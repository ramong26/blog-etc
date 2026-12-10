import { NoteDetailPage } from '@/page/notes/ui/NoteDetailPage';

interface NotesDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function NotesDetailPage({
  params,
}: NotesDetailPageProps) {
  const { slug } = await params;
  return <NoteDetailPage slug={slug} />;
}
