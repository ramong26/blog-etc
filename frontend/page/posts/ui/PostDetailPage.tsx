import Link from 'next/link';
import { notFound } from 'next/navigation';

import { formatDateWithDots } from '@/shared/lib/formatDateWithDots';
import { getContentEntry } from '@/shared/lib/getMdxContent';
import { getPostCategory } from '@/shared/model/post-category';
import { MdxBody } from '@/shared/ui/MdxBody';

interface PostDetailPageProps {
  slug: string;
}

export async function PostDetailPage({ slug }: PostDetailPageProps) {
  const entry = await getContentEntry('posts', slug);

  if (!entry) notFound();
  const category = getPostCategory(entry.category);

  return (
    <article
      id="post-detail"
      className="content-detail mx-auto max-w-[672px] break-keep"
    >
      <Link
        href="/posts"
        className="flex min-h-11 w-fit items-center gap-1.5 text-15 font-medium text-ash hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <span aria-hidden="true">←</span> All Posts
      </Link>
      <header className="flex flex-col gap-3.5 border-b border-mist pt-6 pb-9">
        <div className="flex flex-wrap items-center gap-2.5 text-12 font-medium text-ash tabular-nums">
          <span
            className={`rounded-full px-2 py-[5px] text-12 font-semibold uppercase ${category === 'etc' ? 'bg-[#eef1ed] text-charcoal' : 'bg-blue-100 text-blue-700'}`}
          >
            {category}
          </span>
          {entry.date && (
            <time dateTime={entry.date}>{formatDateWithDots(entry.date)}</time>
          )}
        </div>
        <h1 className="text-27 font-bold text-pretty wrap-anywhere text-ink-black sm:text-36">
          {entry.title}
        </h1>
        {entry.description && (
          <p className="text-15 wrap-anywhere text-ash sm:text-18">
            {entry.description}
          </p>
        )}
        {entry.tags.length > 0 && (
          <ul
            className="flex flex-wrap gap-x-2.5 gap-y-1 text-12 wrap-anywhere text-ash"
            aria-label="태그"
          >
            {entry.tags.map((tag, index) => (
              <li key={`${tag}-${index}`}>#{tag}</li>
            ))}
          </ul>
        )}
        {entry.image && (
          // MDX frontmatter can reference either a local image or an external URL.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={entry.image}
            alt=""
            className="mt-[18px] h-auto w-full rounded-[14px]"
          />
        )}
      </header>
      <div className="mdx-body pt-9 text-18 wrap-anywhere text-graphite [interpolate-size:allow-keywords] [&_details::details-content]:h-0 [&_details::details-content]:overflow-hidden [&_details::details-content]:transition-[height,content-visibility] [&_details::details-content]:[transition-behavior:allow-discrete] [&_details::details-content]:duration-300 motion-reduce:[&_details::details-content]:duration-0 [&_details[open]::details-content]:h-auto [&_h2]:mt-11 [&_h2]:text-24 [&_h2]:font-bold [&_h3]:mt-9 [&_h3]:text-21 [&_h3]:font-bold [&_h4]:mt-7 [&_h4]:text-18 [&_h4]:font-bold [&_img]:rounded-[14px]">
        <MdxBody source={entry.body} />
      </div>
      <div className="mt-14 border-t border-mist pt-5">
        <Link
          href="/posts"
          className="flex min-h-11 w-fit items-center gap-1.5 text-15 font-medium text-ash hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          <span aria-hidden="true">←</span> 목록으로
        </Link>
      </div>
    </article>
  );
}
