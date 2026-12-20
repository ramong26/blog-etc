import { NotesPage } from '@/page/notes';

import { pageMetadata } from '@/shared/lib/contentMetadata';

export const metadata = pageMetadata(
  '노트',
  '개발하며 배운 개념과 다시 찾아볼 짧은 메모들 입니다.',
  '/notes',
);

export default function Page() {
  return <NotesPage />;
}
