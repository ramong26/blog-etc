import type { Metadata } from 'next';

import { NoteDetailPage } from '@/page/notes/ui/NoteDetailPage';

import { contentMetadata } from '@/shared/lib/contentMetadata';

interface NotesDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: NotesDetailPageProps): Promise<Metadata> {
  const { slug } = await params;

  return contentMetadata('notes', slug);
}

export default async function NotesDetailPage({
  params,
}: NotesDetailPageProps) {
  const { slug } = await params;
  return <NoteDetailPage slug={slug} />;
}
