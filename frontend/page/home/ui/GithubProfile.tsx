import Image from 'next/image';
import { Suspense } from 'react';

import {
  getGithubProfile,
  githubUsername,
} from '../model/getGithubProfile';
import { profileLinks } from '../model/profile-links';
import { GithubContributionGraph } from './GithubContributionGraph';

export function GithubProfile() {
  return (
    <Suspense
      fallback={
        <>
          <ProfileIntro username={githubUsername} />
          <p
            role="status"
            className="hidden rounded-lg border border-mist bg-linen px-4 py-3 text-caption text-ash sm:block"
          >
            GitHub 기여 내역을 불러오는 중입니다.
          </p>
        </>
      }
    >
      <GithubProfileContent />
    </Suspense>
  );
}

async function GithubProfileContent() {
  const profile = await getGithubProfile();

  return (
    <>
      <ProfileIntro
        username={profile?.username ?? githubUsername}
        avatarUrl={profile?.avatarUrl}
      />
      {profile ? (
        <GithubContributionGraph contributions={profile.contributions} />
      ) : (
        <p className="hidden rounded-lg border border-mist bg-linen px-4 py-3 text-caption text-ash sm:block">
          GitHub 기여 내역을 불러올 수 없습니다.
        </p>
      )}
    </>
  );
}

interface ProfileIntroProps {
  username: string;
  avatarUrl?: string;
}

function ProfileIntro({ username, avatarUrl }: ProfileIntroProps) {
  return (
    <section aria-labelledby="home-profile">
      <div className="flex items-center gap-4">
        <div
          className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-2xl border border-mist bg-[#f0f2ef] text-2xl font-semibold text-ash"
          aria-hidden="true"
        >
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt=""
              width={64}
              height={64}
              className="size-full object-cover"
            />
          ) : (
            username.slice(0, 1).toUpperCase()
          )}
        </div>
        <div className="min-w-0">
          <h1
            id="home-profile"
            className="text-[30px] leading-tight font-bold tracking-tight break-all text-ink-black"
          >
            {username}
          </h1>
          <p className="mt-1 text-sm font-medium text-ash">김수연 · 개발자</p>
        </div>
      </div>
      <p className="mt-5 text-[17px] leading-relaxed text-charcoal">
        언젠가 짱이 될거야
      </p>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="프로필 링크">
        {profileLinks.map(({ href, label, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith('https:') ? '_blank' : undefined}
              rel={
                href.startsWith('https:') ? 'noopener noreferrer' : undefined
              }
              className="flex min-h-10 items-center gap-2 rounded-lg border border-mist bg-paper px-3.5 text-sm font-medium text-graphite hover:border-fog hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Icon aria-hidden="true" className="size-4" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
