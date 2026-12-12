import { getContentEntries } from '@/shared/lib/getMdxContent';

import { NotesList } from './NotesList';

export async function NotesPage() {
  const entries = await getContentEntries('notes').catch(() => null);

  return (
    <section
      id="notes-page"
      className="flex flex-col gap-7 break-keep"
      aria-labelledby="notes-title"
    >
      <div className="flex items-baseline gap-3">
        <h1 id="notes-title" className="text-30 font-bold text-ink-black">
          Notes
        </h1>
        {entries && (
          <span className="text-15 font-medium text-ash tabular-nums">
            {entries.length}개의 메모
          </span>
        )}
      </div>
      {entries === null ? (
        <p role="alert" className="border-y border-mist py-8 text-ash">
          콘텐츠를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
        </p>
      ) : entries.length === 0 ? (
        <p
          role="status"
          className="rounded-lg border border-mist bg-linen px-4 py-6 text-15 text-ash"
        >
          아직 등록된 글이 없습니다.
        </p>
      ) : (
        <NotesList entries={entries} />
      )}
    </section>
  );
}
