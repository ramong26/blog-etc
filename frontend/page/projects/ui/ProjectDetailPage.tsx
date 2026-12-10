import Link from 'next/link';
import { notFound } from 'next/navigation';

import { getContentEntry } from '@/shared/lib/getMdxContent';
import { MdxBody } from '@/shared/ui/MdxBody';

interface ProjectDetailPageProps {
  slug: string;
}

export async function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const entry = await getContentEntry('projects', slug);

  if (!entry) notFound();

  return (
    <article className="content-detail flex flex-col gap-8">
      <Link
        href="/projects"
        className="w-fit text-body text-ash hover:text-signal-blue"
      >
        ← All Projects
      </Link>
      <header className="space-y-3 border-b border-mist pb-8">
        <h1 className="text-heading-sm font-semibold text-ink-black">
          {entry.title}
        </h1>
        {entry.description && (
          <p className="text-body text-ash">{entry.description}</p>
        )}
        {entry.date && (
          <time dateTime={entry.date} className="text-caption text-ash">
            {entry.date}
          </time>
        )}
      </header>
      <div className="mdx-body">
        <MdxBody source={entry.body} />
      </div>
    </article>
  );
}
