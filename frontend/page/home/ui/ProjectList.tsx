import { useQuery } from '@tanstack/react-query';

import { getProjectListQuery } from '@/entities/project/api/projectQuery';
import { SubTitle } from '@/shared/ui/SubTitle';

const projectMonthFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
});

const fallbackProjectImage =
  'linear-gradient(145deg, #282834 0%, #444141 48%, #41a1cf 100%)';

export default function ProjectList() {
  const {
    data: projects,
    isLoading,
    error,
  } = useQuery({
    ...getProjectListQuery(),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });

  return (
    <section
      className="flex flex-col gap-4"
      aria-labelledby="projects-title"
      aria-busy={isLoading}
    >
      <SubTitle id="projects-title" text="# Projects" />

      <div className="divide-y divide-mist border-y border-mist">
        {isLoading && (
          <div
            role="status"
            className="flex min-h-40 items-center justify-center text-ash"
          >
            프로젝트를 불러오는 중이에요
          </div>
        )}

        {error && !isLoading && (
          <div
            role="alert"
            className="flex min-h-40 items-center justify-center p-4 text-ash"
          >
            프로젝트를 불러오는 중 오류가 발생했어요
          </div>
        )}

        {projects?.length === 0 && !isLoading && !error && (
          <div className="flex min-h-40 items-center justify-center text-ash">
            등록된 프로젝트가 없어요
          </div>
        )}

        {projects?.map((project) => (
          <article
            key={project.id}
            className="group flex gap-4 py-5 sm:gap-6 sm:py-6"
          >
            <div
              role="img"
              aria-label={`${project.title} 프로젝트 이미지`}
              className="relative min-h-32 w-28 flex-none overflow-hidden rounded-xl border border-mist bg-linen bg-cover bg-center sm:min-h-40 sm:w-48"
              style={{
                backgroundImage: project.thumbnail
                  ? `url(${project.thumbnail})`
                  : fallbackProjectImage,
              }}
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
                    <time dateTime={project.startedAt}>
                      {projectMonthFormatter.format(
                        new Date(project.startedAt),
                      )}
                    </time>{' '}
                    —{' '}
                    <time dateTime={project.endedAt}>
                      {projectMonthFormatter.format(new Date(project.endedAt))}
                    </time>
                  </span>
                </div>
                <p className="text-body-sm font-medium text-charcoal">
                  {project.subtitle}
                </p>
                <p className="line-clamp-2 text-caption leading-relaxed text-ash">
                  {project.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-caption-sm text-ash">
                <span className="font-medium text-charcoal">
                  인원 {project.people ?? '미정'}
                </span>
                <span aria-hidden="true" className="text-mist">
                  /
                </span>
                <ul className="flex flex-wrap gap-x-2" aria-label="기술 스택">
                  {project.tag?.map((technology) => (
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
