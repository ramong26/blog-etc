import { SubTitle } from '@/shared/ui/SubTitle';

const projects = [
  {
    title: 'Blog Etc.',
    people: '1명',
    period: '2025. 12 — 진행 중',
    description: '기록과 실험을 한곳에 모은 개인 개발 아카이브',
    summary:
      '글, 노트, 프로젝트를 한 흐름으로 연결하고 GitHub 활동까지 보여주는 개인 블로그입니다.',
    stack: ['Next.js', 'TypeScript', 'NestJS'],
    image: 'linear-gradient(145deg, #282834 0%, #444141 48%, #41a1cf 100%)',
  },
  {
    title: 'Roomie',
    people: '4명',
    period: '2025. 03 — 2025. 08',
    description: '취향을 바탕으로 함께 살 사람을 찾는 매칭 서비스',
    summary:
      '생활 패턴과 선호 조건을 비교해 잘 맞는 룸메이트를 발견하고 대화를 시작할 수 있습니다.',
    stack: ['React', 'TanStack Query', 'Node.js'],
    image: 'linear-gradient(145deg, #dee2de 0%, #b4b8b4 54%, #646464 100%)',
  },
  {
    title: 'Moa',
    people: '3명',
    period: '2024. 09 — 2025. 01',
    description: '흩어진 링크와 영감을 가볍게 수집하는 북마크 도구',
    summary:
      '저장한 자료를 주제별로 정리하고 짧은 메모를 더해 나만의 레퍼런스 보드를 만듭니다.',
    stack: ['Next.js', 'Zustand', 'PostgreSQL'],
    image: 'linear-gradient(145deg, #f9faf7 0%, #dee2de 58%, #41a1cf 140%)',
  },
] as const;

export default function ProjectList() {
  return (
    <section className="flex flex-col gap-4" aria-labelledby="projects-title">
      <SubTitle id="projects-title" text="# Projects" />

      <div className="divide-y divide-mist border-y border-mist">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex gap-4 py-5 sm:gap-6 sm:py-6"
          >
            <div
              role="img"
              aria-label={`${project.title} 프로젝트 이미지`}
              className="relative min-h-32 w-28 flex-none overflow-hidden rounded-xl border border-mist bg-linen sm:min-h-40 sm:w-48"
              style={{ backgroundImage: project.image }}
            >
              <span className="absolute right-3 bottom-3 font-serif text-heading-sm font-normal text-paper">
                {project.title.slice(0, 1)}
              </span>
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 py-0.5">
              <div className="space-y-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-subheading font-semibold text-graphite transition-colors group-hover:text-signal-blue">
                    {project.title}
                  </h3>
                  <span className="shrink-0 text-caption-sm text-ash">
                    {project.period}
                  </span>
                </div>
                <p className="text-body-sm font-medium text-charcoal">
                  {project.description}
                </p>
                <p className="line-clamp-2 text-caption leading-relaxed text-ash">
                  {project.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-caption-sm text-ash">
                <span className="font-medium text-charcoal">
                  인원 {project.people}
                </span>
                <span aria-hidden="true" className="text-mist">
                  /
                </span>
                <ul className="flex flex-wrap gap-x-2" aria-label="기술 스택">
                  {project.stack.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
