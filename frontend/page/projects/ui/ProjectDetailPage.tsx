import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { GithubIcon } from '@/shared/icons';
import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';
import { getContentEntry } from '@/shared/lib/getMdxContent';
import { MdxBody } from '@/shared/ui/MdxBody';

interface ProjectDetailPageProps {
  slug: string;
}

export async function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const entry = await getContentEntry('projects', slug);

  if (!entry) notFound();

  return (
    <article id="project-detail" className="break-keep">
      <Link
        href="/projects"
        className="inline-flex min-h-11 items-center gap-1.5 text-15 font-medium text-ash hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span aria-hidden="true">←</span> All Projects
      </Link>
      <header className="flex flex-col gap-3.5 pt-6 pb-7">
        <h1 className="text-30 font-bold break-words text-ink-black sm:text-40">
          {entry.title}
        </h1>
        {entry.description && (
          <p className="text-18 break-words text-ash">{entry.description}</p>
        )}
        {(entry.github || entry.website) && (
          <div className="mt-1 flex flex-wrap gap-2">
            {entry.github && (
              <a
                href={entry.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-mist bg-paper px-3.5 text-15 font-medium text-graphite hover:border-fog hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <GithubIcon aria-hidden="true" className="size-4" />
                GitHub
              </a>
            )}
            {entry.website && (
              <a
                href={entry.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-mist bg-paper px-3.5 text-15 font-medium text-graphite hover:border-fog hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                배포 사이트 <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </header>
      <div className="relative grid aspect-video place-items-center overflow-hidden rounded-[14px] border border-mist bg-[#eef1ed] text-48 font-semibold text-ash/45">
        {entry.image ? (
          <Image
            src={entry.image}
            alt={`${entry.title} 대표 이미지`}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, 720px"
            className="object-cover"
          />
        ) : (
          <span aria-hidden="true">
            {entry.title.trim().slice(0, 1).toUpperCase()}
          </span>
        )}
      </div>
      {(entry.period ||
        entry.date ||
        entry.projectType ||
        entry.role ||
        entry.tags.length > 0) && (
        <dl className="mt-7 border-t border-mist">
          {(entry.period || entry.date) && (
            <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#eceee9] py-3">
              <dt className="text-15 font-semibold text-ash">
                {entry.period ? '기간' : '날짜'}
              </dt>
              <dd className="text-15 text-ink-black">
                {entry.period || (
                  <time dateTime={entry.date}>
                    {formatDateWithDots(entry.date)}
                  </time>
                )}
              </dd>
            </div>
          )}
          {entry.projectType && (
            <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#eceee9] py-3">
              <dt className="text-15 font-semibold text-ash">형태</dt>
              <dd className="text-15 text-ink-black">{entry.projectType}</dd>
            </div>
          )}
          {entry.role && (
            <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#eceee9] py-3">
              <dt className="text-15 font-semibold text-ash">맡은 일</dt>
              <dd className="text-15 text-ink-black">{entry.role}</dd>
            </div>
          )}
          {entry.tags.length > 0 && (
            <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 border-b border-[#eceee9] py-3">
              <dt className="text-15 font-semibold text-ash">기술</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {entry.tags.map((tag, index) => (
                    <li
                      key={`${index}-${tag}`}
                      className="rounded-md bg-blue-50 px-2 py-1.5 text-12 font-medium break-all text-blue-700"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
      )}
      <div className="mdx-body mt-14 text-18 text-graphite [interpolate-size:allow-keywords] [&_details]:mt-6 [&_details::details-content]:h-0 [&_details::details-content]:overflow-hidden [&_details::details-content]:transition-[height,content-visibility] [&_details::details-content]:[transition-behavior:allow-discrete] [&_details::details-content]:duration-300 motion-reduce:[&_details::details-content]:duration-0 [&_details[open]::details-content]:h-auto [&_h2]:mt-14 [&_h2]:text-24 [&_h2]:font-bold [&_h3]:mt-8 [&_h3]:text-21 [&_h3]:font-bold [&_img]:rounded-xl [&_summary]:min-h-11 [&_summary]:cursor-pointer [&_summary]:text-15 [&_summary]:font-semibold [&_summary:focus-visible]:outline-2 [&_summary:focus-visible]:outline-blue-500 [&_summary:hover]:text-blue-700 [&_video]:max-w-full [&_video]:rounded-xl">
        <MdxBody source={entry.body} />
      </div>
      <div className="mt-14 border-t border-mist pt-6">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-1.5 text-15 font-medium text-ash hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <span aria-hidden="true">←</span> All Projects
        </Link>
      </div>
    </article>
  );
}
