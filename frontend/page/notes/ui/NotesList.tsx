import Link from 'next/link';

import type { ContentEntry } from '@/shared/model/mdx-content';

import { notePreview } from '../model/note-preview';

interface NotesListProps {
  entries: ContentEntry[];
}

export function NotesList({ entries }: NotesListProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 min-[640px]:grid-cols-4 min-[640px]:gap-4">
      {entries.map((entry) => (
        <li key={entry.slug} className="min-w-0">
          <Link
            href={`/notes/${entry.slug}`}
            className="group relative flex h-full min-h-40 flex-col gap-2 rounded-sm border border-[#e6e9e5] bg-paper px-4 pt-[18px] pb-6 hover:border-fog focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <h2 className="text-15 font-bold wrap-anywhere text-blue-500 group-hover:text-blue-700">
              {entry.title}
            </h2>
            {(entry.body || entry.description) && (
              <p className="text-12 break-words text-charcoal">
                {notePreview(entry.body, entry.description)}
              </p>
            )}
            {entry.date && (
              <time
                dateTime={entry.date}
                className="mt-auto text-12 font-medium text-ash tabular-nums"
              >
                {entry.date.replace(/^\d{4}-(\d{2})-(\d{2})$/, '$1.$2')}
              </time>
            )}
            <span
              aria-hidden="true"
              className="absolute right-0 bottom-0 size-[18px] rounded-tl-[3px] bg-[linear-gradient(315deg,var(--color-parchment)_50%,#e6e9e5_50%)]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
