import Image from 'next/image';

import {
  getGithubProfile,
  githubProfileUrl,
  githubUsername,
} from '../model/getGithubProfile';

import { GithubContributionGraph } from './GithubContributionGraph';

export async function GithubProfile() {
  const profile = await getGithubProfile();
  const username = profile?.username ?? githubUsername;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        {profile?.avatarUrl && (
          <Image
            src={profile.avatarUrl}
            alt=""
            width={64}
            height={64}
            className="rounded-2xl"
          />
        )}
        <a className="text-body text-ash hover:text-signal-blue" href={githubProfileUrl}>
          {username}
        </a>
      </div>
      {profile ? (
        <GithubContributionGraph contributions={profile.contributions} />
      ) : (
        <p className="text-caption text-ash">
          GitHub 기여 내역을 불러올 수 없습니다.
        </p>
      )}
    </div>
  );
}
