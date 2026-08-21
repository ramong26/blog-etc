import { SubTitle } from '@/shared/ui/SubTitle';

const recentNotes = [
  {
    title: '좋은 이름은 설명을 줄인다',
    note: '한 번 더 읽어야 이해되는 이름이라면 아직 덜 다듬어진 코드일지도 모른다.',
    date: '2026. 08. 14',
    className: '-rotate-1 bg-linen',
  },
  {
    title: '오늘의 작은 발견',
    note: '복잡한 상태보다 브라우저가 이미 잘하는 일을 먼저 찾아보자.',
    date: '2026. 08. 11',
    className: 'rotate-1 bg-parchment',
  },
  {
    title: '기록하는 이유',
    note: '정답을 남기기보다 그때 어떤 질문을 했는지 잊지 않기 위해 쓴다.',
    date: '2026. 08. 07',
    className: '-rotate-0.5 bg-paper',
  },
  {
    title: '디자인 메모',
    note: '색을 더하기 전에 여백과 글자 크기만으로 리듬을 만들 수 있는지 본다.',
    date: '2026. 08. 02',
    className: 'rotate-0.5 bg-linen',
  },
] as const;

export default function RecentNoteCard() {
  return (
    <section className="flex flex-col gap-4" aria-labelledby="notes-title">
      <SubTitle id="notes-title" text="# Recent Notes" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {recentNotes.map((note) => (
          <article
            key={note.title}
            className={`relative flex min-h-44 flex-col justify-between rounded-sm border border-mist px-5 pt-7 pb-5 shadow-[0_8px_18px_rgba(23,23,23,0.06)] transition-transform duration-200 hover:-translate-y-1 hover:rotate-0 ${note.className}`}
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
                {note.note}
              </p>
            </div>
            <time className="mt-5 text-caption-sm text-ash">{note.date}</time>
          </article>
        ))}
      </div>
    </section>
  );
}
