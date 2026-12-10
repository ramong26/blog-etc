import Link from 'next/link';
import { Suspense } from 'react';

import { EmailIcon, GithubIcon, LinkedinIcon } from '@/shared/icons';
import type { ContentKind } from '@/shared/model/mdx-content';

import { contentSections } from '../model/content-sections';
import { githubProfileUrl } from '../model/getGithubProfile';
import { GithubProfile } from './GithubProfile';
import { HomeContentList } from './HomeContentList';

interface HomePageProps {
  contentErrors: Record<ContentKind, boolean>;
}

export function HomePage({ contentErrors }: HomePageProps) {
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
        <Suspense
          fallback={
            <p role="status" className="text-caption text-ash">
              GitHub 기여 내역을 불러오는 중입니다.
            </p>
          }
        >
          <GithubProfile />
        </Suspense>
        <div className="flex items-center gap-4">
          <Link
            href={githubProfileUrl}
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
      {contentSections.map(({ kind, title, limit }) => (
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
          {contentErrors[kind] ? (
            <p role="alert" className="border-y border-mist py-8 text-ash">
              콘텐츠를 불러오지 못했습니다. 잠시 후 다시 확인해 주세요.
            </p>
          ) : (
            <HomeContentList kind={kind} limit={limit} />
          )}
        </section>
      ))}
    </div>
  );
}
