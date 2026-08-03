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
    <article className="mx-auto w-full max-w-280 px-6 pb-20 sm:px-10">
      <header className="border-b-[3px] border-[#111111] pb-10">
        <div className="mb-8 flex items-center justify-between border-b border-[#d8d8d8] py-4 font-mono text-12 text-[#8b8b8b]">
          <Link
            href="/posts"
            className="text-[#111111] underline-offset-4 transition-colors hover:text-[#c1121f] hover:underline"
          >
            &larr; ALL POSTS
          </Link>
          <span>NO. {id.padStart(3, '0')}</span>
        </div>

        <h1 className="font-serif text-6xl font-bold text-[#111111] sm:text-8xl">
          {post.title}
        </h1>

        <div className="mt-8 flex flex-col gap-6 border-l-4 border-[#c1121f] pl-5 sm:flex-row sm:items-end sm:justify-between">
          <ul aria-label="게시글 태그" className="flex flex-wrap gap-2">
            {/* {post.tags.map((tag) => (
              <li key={tag}>
                <Badge className="rounded-none border-2 border-[#111111] bg-transparent px-4 py-3 font-mono text-lg text-[#111111]">
                  {tag}
                </Badge>
              </li>
            ))} */}
          </ul>

          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 font-mono text-12">
            <dt className="text-[#8b8b8b]">PUBLISHED</dt>
            <dd className="text-right text-[#111111]">
              {formatDateWithDots(post.createdAt)}
            </dd>
            <dt className="text-[#8b8b8b]">UPDATED</dt>
            <dd className="text-right text-[#111111]">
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
        <figcaption className="mt-2 flex items-center justify-between font-mono text-11 text-[#8b8b8b]">
          <span>FEATURED IMAGE</span>
          <span>POST / {post.id}</span>
        </figcaption>
      </figure>

      <div className="mx-auto max-w-210">
        <div className="font-serif text-lg leading-[1.9] text-[#111111] sm:text-xl">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="mt-16 mb-7 font-sans text-6xl leading-[1.05] font-bold tracking-tight first:mt-0 sm:text-6xl">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="mt-14 mb-6 border-b-2 border-[#111111] pb-3 font-sans text-4xl leading-tight font-bold tracking-tight sm:text-4xl">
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
                <ul className="list-square my-3 space-y-2 pl-7 marker:text-[#c1121f]">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="my-6 list-decimal space-y-2 pl-7 marker:font-mono marker:font-bold marker:text-[#c1121f]">
                  {children}
                </ol>
              ),
              blockquote: ({ children }) => (
                <blockquote className="bg-[#ebebeb] my-8 border-l-4 border-[#c1121f] px-6 py-1 text-2xl text-[#8b8b8b] italic">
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
                    className="font-semibold break-words text-[#c1121f] underline decoration-2 underline-offset-4"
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
                    className="h-auto w-full border-2 border-[#111111] object-cover"
                  />
                  {alt ? (
                    <span className="mt-2 block font-mono text-11 text-[#8b8b8b]">
                      {alt}
                    </span>
                  ) : null}
                </span>
              ),
              pre: ({ children }) => (
                <pre className="bg-[#ebebeb] my-4 overflow-x-auto border-2 border-[#111111] p-5 font-mono text-sm leading-7">
                  {children}
                </pre>
              ),
              code: ({ children, className }) =>
                className ? (
                  <code className={className}>{children}</code>
                ) : (
                  <code className="bg-[#ebebeb] rounded-sm px-1.5 py-0.5 font-mono text-[0.85em] text-[#c1121f]">
                    {children}
                  </code>
                ),
              hr: () => (
                <div
                  role="separator"
                  aria-orientation="horizontal"
                  className="my-8 h-1 w-20 bg-[#c1121f]"
                />
              ),
              strong: ({ children }) => (
                <strong className="font-bold text-[#111111]">
                  {children}
                </strong>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>

        <footer className="mt-16 flex items-center justify-between border-y-[3px] border-[#111111] py-5 font-mono text-12">
          <span className="text-[#8b8b8b]">END OF POST</span>
          <Link
            href="/posts"
            className="font-bold text-[#111111] underline-offset-4 transition-colors hover:text-[#c1121f] hover:underline"
          >
            BACK TO INDEX &rarr;
          </Link>
        </footer>
      </div>
    </article>
  );
}
