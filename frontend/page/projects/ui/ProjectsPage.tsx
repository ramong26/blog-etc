import { getContentSummaries } from '@/shared/lib/getMdxContent';
import { ContentEntryLink } from '@/shared/ui';

export async function ProjectsPage() {
  const entries = await getContentSummaries('projects').catch(() => null);

  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-heading-sm font-semibold text-ink-black">
        # All Projects
      </h1>
      {entries === null ? (
        <p role="alert" className="border-y border-mist py-8 text-ash">
          콘텐츠를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
        </p>
      ) : entries.length === 0 ? (
        <p role="status" className="border-y border-mist py-8 text-body text-ash">
          아직 등록된 글이 없습니다.
        </p>
      ) : (
        <div className="divide-y divide-mist border-y border-mist">
          {entries.map((entry) => (
            <ContentEntryLink
              key={entry.slug}
              entry={entry}
              href={`/projects/${entry.slug}`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
