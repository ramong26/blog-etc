import { getContentSummaries } from '@/shared/lib/getMdxContent';

import { ProjectList } from './ProjectList';

export async function ProjectsPage() {
  const entries = await getContentSummaries('projects').catch(() => null);

  return (
    <section id="projects-page" className="flex flex-col gap-7 break-keep">
      <div className="flex flex-wrap items-baseline gap-3">
        <h1 className="text-30 font-bold text-ink-black">Projects</h1>
        {entries !== null && (
          <span className="text-15 font-medium text-ash tabular-nums">
            {entries.length}개의 프로젝트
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
        <ProjectList entries={entries} />
      )}
    </section>
  );
}
