'use client';

import Image from 'next/image';

import { useQuery } from '@tanstack/react-query';

import { getGithubProfileOverviewQuery } from '@/entities/github';

import { GithubContributionGraph } from './GithubContributionGraph';

export function GithubProfile() {
  const { data } = useQuery({
    ...getGithubProfileOverviewQuery(),
    staleTime: 300000,
    retry: false,
  });
  if (!data) return null;
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        {data.avatarUrl && (
          <Image
            src={data.avatarUrl}
            alt={`${data.username} 프로필 이미지`}
            width={64}
            height={64}
            className="rounded-2xl"
          />
        )}
        <span className="text-body text-ash">{data.username}</span>
      </div>
      <GithubContributionGraph contributions={data.contributions} />
    </div>
  );
}
