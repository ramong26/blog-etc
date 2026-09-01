'use client';

import Image from 'next/image';
import Link from 'next/link';

import { useQuery } from '@tanstack/react-query';

import { getGithubProfileOverviewQuery } from '@/entities/github/api/githubQuery';
import { EmailIcon, GithubIcon, LinkedinIcon } from '@/shared/icons';

import { GithubContributionGraph } from './GithubContributionGraph';
import ProjectList from './ProjectList';
import RecentMemoCardList from './RecentMemoCardList';
import RecentPostCardList from './RecentPostCardList';

export function HomePage() {
  // TODO: 왜 fetch이 되는거지... fetch 될 때 동안 그 전 데이터 유지하고 싶은데
  const { data: githubProfileOverview } = useQuery({
    ...getGithubProfileOverviewQuery(),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  });
  return (
    <div className="flex flex-col gap-20">
      <section className="flex flex-col gap-10">
        <div className="flex gap-6">
          {githubProfileOverview?.avatarUrl !== '' &&
          githubProfileOverview?.avatarUrl ? (
            <Image
              src={githubProfileOverview.avatarUrl}
              alt={`${githubProfileOverview.username} 프로필 이미지`}
              width={64}
              height={64}
              className="rounded-2xl"
            />
          ) : (
            <div className="h-16 w-16 flex-none rounded-2xl border border-fog" />
          )}
          <div className="flex w-full flex-col justify-between">
            <span className="text-heading-sm font-semibold text-ink-black">
              김수연 {githubProfileOverview?.username ?? ''}
            </span>
            <div className="flex w-full items-center justify-between">
              <span className="text-subheading font-medium text-ash">
                개발자
              </span>
              <div className="flex h-fit items-center gap-1.5">
                <EmailIcon className="h-4 w-4 text-ash" />
                <div className="text-body text-ash">
                  rlatndus21049@gmail.com
                </div>
              </div>
            </div>
          </div>
        </div>
        <span className="text-body leading-relaxed font-light text-ash">
          언젠가 짱이 될거야
        </span>
        {/*  <span className="text-body leading-relaxed font-light text-ash">
          안녕하세요. 현재 프론트엔드 개발자로 활동하고 있는 김수연이라고합니다.
          <br /> 현재는
         <span className="font-medium text-ink-black">
            {' '}
            Next.js, React, TypeScript
          </span>
          를 주로 사용하고 있습니다. NestJS를 추가로 공부하고 있으며 그 후에
          Python을 공부할 계획입니다. 추후 React Native, Rust 등을 공부해서
          필요한 기능에 따라 맞는 언어를 선택하여 개발할 수 있는 개발자가 되고
          싶습니다.
        </span>*/}
        {/*  last played  */}
        <div className="flex gap-4">
          <Link
            href="https://github.com/ramong26"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4.5 w-4.5 text-ash" />
          </Link>
          <Link
            href="https://www.linkedin.com/in/ramong26"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-4.5 w-4.5 text-ash" />
          </Link>
          <Link href="mailto:rlatndus21049@gmail.com" aria-label="Email">
            <EmailIcon className="h-4.5 w-4.5 text-ash" />
          </Link>
        </div>
        <GithubContributionGraph
          contributions={githubProfileOverview?.contributions}
        />
      </section>

      <RecentPostCardList />
      <RecentMemoCardList />
      <ProjectList />
    </div>
  );
}
