import { useQuery } from '@tanstack/react-query';

import { getMemoListQuery } from '@/entities/memo/api/memoQuery';
import { cn } from '@/shared/lib/cn';
import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';
import { SubTitle } from '@/shared/ui/SubTitle';

import { noteCardStyles } from '../model/noteCardStyles';

export default function RecentMemoCardList() {
  const {
    data: recentNotes,
    isLoading,
    error,
  } = useQuery({
    ...getMemoListQuery(),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return (
    <section
      className="flex flex-col gap-4"
      aria-labelledby="notes-title"
      aria-busy={isLoading}
    >
      <SubTitle id="notes-title" text="# Recent Memos" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {isLoading && <RecentMemoCardListSkeleton />}

        {recentNotes?.length === 0 && !isLoading && (
          <div className="flex min-h-44 items-center justify-center rounded-sm border border-mist bg-paper text-ash sm:col-span-2 lg:col-span-4">
            최근 작성된 메모가 없어요
          </div>
        )}

        {error && !isLoading && (
          <div className="flex min-h-44 items-center justify-center rounded-sm border border-mist bg-paper p-4 text-ash sm:col-span-2 lg:col-span-4">
            메모를 불러오는 중 오류가 발생했어요
          </div>
        )}

        {recentNotes?.map((note, index) => (
          <article
            key={note.id}
            className={cn(
              `relative flex min-h-44 cursor-pointer flex-col justify-between rounded-sm border border-mist px-5 pt-7 pb-5 shadow-[0_8px_18px_rgba(23,23,23,0.03)] transition-transform duration-200`,
              `hover:-translate-y-1 hover:rotate-0`,
              noteCardStyles[index % noteCardStyles.length],
            )}
          >
            <span
              aria-hidden="true"
              className="absolute top-0 left-1/2 h-4 w-14 -translate-x-1/2 -translate-y-1/2 bg-mist/70"
            />
            <div className="space-y-3">
              <h3 className="text-body font-semibold text-graphite">
                {note.title}
              </h3>
              <p className="line-clamp-3 text-caption leading-relaxed text-charcoal">
                {note.content}
              </p>
            </div>
            <time className="mt-5 text-caption-sm text-ash">
              {formatDateWithDots(note.createdAt)}
            </time>
          </article>
        ))}
      </div>
    </section>
  );
}

function RecentMemoCardListSkeleton() {
  return Array.from({ length: 4 }, (_, index) => (
    <div
      key={index}
      className="min-h-44 animate-pulse rounded-sm border border-mist bg-linen"
    />
  ));
}
