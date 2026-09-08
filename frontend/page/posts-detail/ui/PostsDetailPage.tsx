import Link from 'next/link';

import ReactMarkdown from 'react-markdown';

import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';

import { POST_DETAIL_PAGE_MOCK } from '../model/post-detail-page-mock';

interface PostsDetailPageProps {
  id: string;
}

export function PostsDetailPage({ id }: PostsDetailPageProps) {
  const post = POST_DETAIL_PAGE_MOCK;

  return (
    <article className="mx-auto w-full px-0 pb-20">
      <header className="rounded-xl border border-mist bg-paper p-5 shadow-[0_1px_1px_rgba(0,0,0,0.08),0_4px_5px_rgba(0,0,0,0.05)] sm:p-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-mist pb-5 text-caption text-ash">
          <Link
            href="/posts"
            className="inline-flex items-center gap-2 rounded-md border border-mist px-3 py-2 font-medium text-graphite transition-colors hover:border-signal-blue hover:text-signal-blue focus-visible:ring-2 focus-visible:ring-signal-blue/30 focus-visible:outline-none"
          >
            <span aria-hidden="true">←</span>
            모든 글
          </Link>
          <span className="rounded-full bg-linen px-3 py-1.5">No. {id.padStart(3, '0')}</span>
        </div>

        <div className="flex flex-wrap gap-2" aria-label="게시글 태그">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-mist bg-linen px-2.5 py-1 text-caption font-medium text-ash"
            >
              #{tag}
            </span>
          ))}
        </div>

        <h1 className="mt-5 font-ppmondwest text-heading font-normal leading-[1.1] tracking-[-0.02em] text-graphite sm:text-display">
          {post.title}
        </h1>

        <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-mist pt-5 text-caption">
          <div className="flex items-center gap-2">
            <dt className="text-ash">작성일</dt>
            <dd className="text-graphite">
              {formatDateWithDots(post.createdAt)}
            </dd>
          </div>
          <div className="flex items-center gap-2">
            <dt className="text-ash">수정일</dt>
            <dd className="text-graphite">
              {formatDateWithDots(post.updatedAt)}
            </dd>
          </div>
        </dl>
      </header>

      <figure className="my-8 overflow-hidden rounded-xl border border-mist bg-paper shadow-[0_1px_1px_rgba(0,0,0,0.08),0_4px_5px_rgba(0,0,0,0.05)] sm:my-10">
        {/* 목데이터의 외부 이미지 URL을 그대로 확인하기 위한 프리뷰입니다. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.thumbnailImageUrl}
          alt={`${post.title} 대표 이미지`}
          className="aspect-video w-full bg-linen object-cover"
        />
        <figcaption className="flex items-center justify-between px-4 py-3 text-caption text-ash">
          <span>대표 이미지</span>
          <span>Post / {post.id}</span>
        </figcaption>
      </figure>

      <div className="mx-auto max-w-210 rounded-xl border border-mist bg-paper px-5 py-8 shadow-[0_1px_1px_rgba(0,0,0,0.08),0_4px_5px_rgba(0,0,0,0.05)] sm:px-10 sm:py-12">
        <div className="font-af text-body leading-8 text-charcoal">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="mt-14 mb-5 font-ppmondwest text-heading font-normal leading-[1.1] tracking-[-0.02em] text-graphite first:mt-0">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mt-12 mb-5 border-b border-mist pb-3 font-ppmondwest text-heading-sm font-normal leading-[1.2] tracking-[-0.02em] text-graphite">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mt-9 mb-4 font-ppmondwest text-heading-sm font-normal leading-[1.2] text-graphite">
                  {children}
                </h3>
              ),
              p: ({ children }) => <p className="my-5 first:mt-0">{children}</p>,
              ul: ({ children }) => (
                <ul className="my-5 list-disc space-y-2 pl-6 marker:text-signal-blue">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="my-5 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-signal-blue">
                  {children}
                </ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="my-8 rounded-r-lg border-l-4 border-signal-blue bg-linen px-5 py-3 text-ash italic">
                  {children}
                </blockquote>
              ),
              a: ({ href, children }) => {
                const isExternal = href?.startsWith('http');

                return (
                  <a
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer noopener' : undefined}
                    className="break-words font-medium text-signal-blue underline decoration-signal-blue/50 underline-offset-4 transition-colors hover:text-cerulean"
                  >
                    {children}
                  </a>
                );
              },
              img: ({ src, alt }) => (
                <span className="my-9 block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt ?? ''}
                    className="h-auto w-full rounded-lg border border-mist bg-linen object-cover"
                  />
                  {alt ? (
                    <span className="mt-2 block text-caption text-ash">
                      {alt}
                    </span>
                  ) : null}
                </span>
              ),
              pre: ({ children }) => (
                <pre className="my-6 overflow-x-auto rounded-lg border border-mist bg-linen p-5 font-mono text-caption leading-6 text-charcoal">
                  {children}
                </pre>
              ),
              code: ({ children, className }) =>
                className ? (
                  <code className={className}>{children}</code>
                ) : (
                  <code className="rounded bg-linen px-1.5 py-0.5 font-mono text-[0.85em] text-cerulean">
                    {children}
                  </code>
                ),
              hr: () => (
                <div
                  role="separator"
                  aria-orientation="horizontal"
                  className="my-10 h-px w-full bg-mist"
                />
              ),
              strong: ({ children }) => (
                <strong className="font-semibold text-graphite">
                  {children}
                </strong>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </div>

      <footer className="mx-auto mt-8 flex max-w-210 items-center justify-between border-t border-mist px-1 py-5 text-caption text-ash">
        <span>글의 끝</span>
        <Link
          href="/posts"
          className="font-medium text-graphite underline-offset-4 transition-colors hover:text-signal-blue hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal-blue/30"
        >
          목록으로 돌아가기 <span aria-hidden="true">→</span>
        </Link>
      </footer>
    </article>
  );
}
