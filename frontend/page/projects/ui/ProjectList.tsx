import Image from 'next/image';
import Link from 'next/link';

import type { ContentSummary } from '@/shared/model/mdx-content';

interface ProjectListProps {
  entries: ContentSummary[];
}

export function ProjectList({ entries }: ProjectListProps) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
      {entries.map((entry) => (
        <li key={entry.slug} className="grid min-w-0">
          <Link
            href={`/projects/${entry.slug}`}
            className="group flex flex-col overflow-hidden rounded-[14px] border border-mist bg-paper hover:border-fog hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 motion-safe:transition motion-safe:hover:-translate-y-0.5"
          >
            <div className="relative grid aspect-[16/10] place-items-center overflow-hidden bg-[#eef1ed] text-48 font-semibold text-ash/45">
              {entry.image ? (
                <Image
                  src={entry.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 639px) 100vw, 360px"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
              ) : (
                <span aria-hidden="true">
                  {entry.title.trim().slice(0, 1).toUpperCase()}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-1.5 border-t border-mist px-5 pt-[18px] pb-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-18 font-bold break-words text-ink-black group-hover:text-blue-700">
                  {entry.title}
                </h2>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-18 text-ash group-hover:text-blue-700"
                >
                  ↗
                </span>
              </div>
              {entry.description && (
                <p className="text-15 break-words text-ash">
                  {entry.description}
                </p>
              )}
              {(entry.tags.length > 0 || entry.date) && (
                <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3">
                  {entry.tags.length > 0 && (
                    <ul className="flex min-w-0 flex-wrap gap-1.5">
                      {entry.tags.map((tag, index) => (
                        <li
                          key={`${index}-${tag}`}
                          className="rounded-md bg-blue-50 px-2 py-1.5 text-12 font-medium break-all text-blue-700"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.date && (
                    <time
                      dateTime={entry.date}
                      className="ml-auto shrink-0 text-12 font-medium text-ash tabular-nums"
                    >
                      {entry.date.replace(/^(\d{4})-(\d{2})-\d{2}$/, '$1.$2')}
                    </time>
                  )}
                </div>
              )}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
