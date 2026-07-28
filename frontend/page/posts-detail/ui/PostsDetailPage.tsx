import Link from 'next/link';

import ReactMarkdown from 'react-markdown';

import { Badge } from '@repo/ui';

import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';

import { POST_DETAIL_PAGE_MOCK } from '../model/post-detail-page-mock';

interface PostsDetailPageProps {
  id: string;
}

export function PostsDetailPage({ id }: PostsDetailPageProps) {
  const post = POST_DETAIL_PAGE_MOCK;

  return (
    <article className="mx-auto w-full max-w-280 px-6 pb-20 sm:px-10">
      <header className="border-b-[3px] border-border-strong pb-10">
        <div className="mb-8 flex items-center justify-between border-b border-border-default py-4 font-mono text-small text-text-muted">
          <Link
            href="/posts"
            className="text-text-primary underline-offset-4 transition-colors hover:text-accent-red hover:underline"
          >
            &larr; ALL POSTS
          </Link>
          <span>NO. {id.padStart(3, '0')}</span>
        </div>

        <h1 className="font-serif text-6xl font-bold text-text-primary sm:text-8xl">
          {post.title}
        </h1>

        <div className="mt-8 flex flex-col gap-6 border-l-4 border-accent-red pl-5 sm:flex-row sm:items-end sm:justify-between">
          <ul aria-label="게시글 태그" className="flex flex-wrap gap-2">
            {/* {post.tags.map((tag) => (
              <li key={tag}>
                <Badge className="rounded-none border-2 border-border-strong bg-transparent px-4 py-3 font-mono text-lg text-text-primary">
                  {tag}
                </Badge>
              </li>
            ))} */}
          </ul>

          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-small">
            <dt className="text-text-muted">PUBLISHED</dt>
            <dd className="text-right text-text-primary">
              {formatDateWithDots(post.createdAt)}
            </dd>
            <dt className="text-text-muted">UPDATED</dt>
            <dd className="text-right text-text-primary">
              {formatDateWithDots(post.updatedAt)}
            </dd>
          </dl>
        </div>
      </header>

      <figure className="my-10">
        {/* 목데이터의 외부 이미지 URL을 그대로 확인하기 위한 프리뷰입니다. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.thumbnailImageUrl}
          alt=""
          className="aspect-video w-full"
        />
        <figcaption className="mt-2 flex items-center justify-between font-mono text-micro text-text-muted">
          <span>FEATURED IMAGE</span>
          <span>POST / {post.id}</span>
        </figcaption>
      </figure>

      <div className="mx-auto max-w-210">
        <div className="font-serif text-lg leading-[1.9] text-text-primary sm:text-xl">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="mt-16 mb-7 font-sans text-6xl leading-[1.05] font-bold tracking-tight first:mt-0 sm:text-6xl">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mt-14 mb-6 border-b-2 border-border-strong pb-3 font-sans text-4xl leading-tight font-bold tracking-tight sm:text-4xl">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="mt-10 mb-4 font-sans text-2xl leading-tight font-bold sm:text-3xl">
                  {children}
                </h3>
              ),
              p: ({ children }) => <p className="text-2xl">{children}</p>,
              ul: ({ children }) => (
                <ul className="list-square my-3 space-y-2 pl-7 marker:text-accent-red">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="my-6 list-decimal space-y-2 pl-7 marker:font-mono marker:font-bold marker:text-accent-red">
                  {children}
                </ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="bg-surface-muted my-8 border-l-4 border-accent-red px-6 py-1 text-2xl text-text-muted italic">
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
                    className="font-semibold break-words text-accent-red underline decoration-2 underline-offset-4"
                  >
                    {children}
                  </a>
                );
              },
              img: ({ src, alt }) => (
                <span className="my-10 block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={alt ?? ''}
                    className="h-auto w-full border-2 border-border-strong object-cover"
                  />
                  {alt ? (
                    <span className="mt-2 block font-mono text-micro text-text-muted">
                      {alt}
                    </span>
                  ) : null}
                </span>
              ),
              pre: ({ children }) => (
                <pre className="bg-surface-muted my-4 overflow-x-auto border-2 border-border-strong p-5 font-mono text-sm leading-7">
                  {children}
                </pre>
              ),
              code: ({ children, className }) =>
                className ? (
                  <code className={className}>{children}</code>
                ) : (
                  <code className="bg-surface-muted rounded-sm px-1.5 py-0.5 font-mono text-[0.85em] text-accent-red">
                    {children}
                  </code>
                ),
              hr: () => (
                <div
                  role="separator"
                  aria-orientation="horizontal"
                  className="my-8 h-1 w-20 bg-accent-red"
                />
              ),
              strong: ({ children }) => (
                <strong className="font-bold text-text-primary">
                  {children}
                </strong>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="mt-16 flex items-center justify-between border-y-[3px] border-border-strong py-5 font-mono text-small">
          <span className="text-text-muted">END OF POST</span>
          <Link
            href="/posts"
            className="font-bold text-text-primary underline-offset-4 transition-colors hover:text-accent-red hover:underline"
          >
            BACK TO INDEX &rarr;
          </Link>
        </footer>
      </div>
    </article>
  );
}
