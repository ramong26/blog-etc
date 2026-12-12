import Link from 'next/link';

import type { ContentKind } from '@/shared/model/mdx-content';

import { contentSections } from '../model/content-sections';
import { GithubProfile } from './GithubProfile';
import { HomeContentList } from './HomeContentList';

interface HomePageProps {
  contentErrors: Record<ContentKind, boolean>;
}

export function HomePage({ contentErrors }: HomePageProps) {
  return (
    <div id="blog-home" className="flex flex-col gap-12 break-keep sm:gap-16">
      <GithubProfile />
      {contentSections.map(({ kind, title, limit }) => (
        <section
          key={kind}
          aria-labelledby={`home-${kind}`}
          className="flex flex-col gap-2"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2
              id={`home-${kind}`}
              className="text-xl leading-[1.3] font-bold tracking-tight text-graphite"
            >
              {title}
            </h2>
            <Link
              className="group inline-flex min-h-9 shrink-0 items-center gap-1 text-sm font-medium text-ash hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              href={`/${kind}`}
              aria-label={`${title} 전체 보기`}
            >
              전체 보기 <span aria-hidden="true" className="inline-block motion-safe:group-hover:animate-[home-arrow-bounce_450ms_ease-in-out]">→</span>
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
