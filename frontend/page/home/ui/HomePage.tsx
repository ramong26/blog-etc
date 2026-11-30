import Link from 'next/link';

import { EmailIcon, GithubIcon, LinkedinIcon } from '@/shared/icons';
import type { ContentEntry, ContentKind } from '@/shared/lib/content';
import { ContentList } from '@/shared/ui/ContentList';

import { GithubProfile } from './GithubProfile';

export function HomePage({
  posts,
  notes,
  projects,
}: {
  posts: ContentEntry[];
  notes: ContentEntry[];
  projects: ContentEntry[];
}) {
  const sections: {
    kind: ContentKind;
    title: string;
    entries: ContentEntry[];
  }[] = [
    { kind: 'posts', title: 'Recent Posts', entries: posts },
    { kind: 'notes', title: 'Recent Memos', entries: notes },
    { kind: 'projects', title: 'Projects', entries: projects },
  ];
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-heading-sm font-semibold text-ink-black">
            김수연
          </h1>
          <span className="text-body text-ash">개발자</span>
        </div>
        <p className="text-body leading-relaxed text-ash">언젠가 짱이 될거야</p>
        <GithubProfile />
        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/ramong26"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon className="h-5 w-5 text-ash" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/ramong26"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-5 w-5 text-ash" />
          </Link>
          <Link href="mailto:rlatndus21049@gmail.com" aria-label="Email">
            <EmailIcon className="h-5 w-5 text-ash" />
          </Link>
        </div>
      </section>
      {sections.map(({ kind, title, entries }) => (
        <section key={kind} className="flex flex-col gap-5">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-subheading font-semibold text-graphite">
              # {title}
            </h2>
            <Link
              className="text-caption text-ash hover:text-signal-blue"
              href={`/${kind}`}
            >
              View all →
            </Link>
          </div>
          <ContentList kind={kind} entries={entries} />
        </section>
      ))}
    </div>
  );
}
