import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { siteTitle } from '../constants/site';
import { httpUrl } from '../model/content-url';
import type { ContentKind } from '../model/mdx-content';
import { getContentEntry } from './getMdxContent';

const siteUrl = httpUrl(process.env.SITE_URL);

export const metadataBase = siteUrl ? new URL(siteUrl) : undefined;

export function pageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = metadataBase ? new URL(path, metadataBase) : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      url,
      type: 'website',
      siteName: siteTitle,
      locale: 'ko_KR',
      title: title + ' | ' + siteTitle,
      description,
    },
  };
}

export async function contentMetadata(
  kind: ContentKind,
  slug: string,
): Promise<Metadata> {
  const entry = await getContentEntry(kind, slug);

  if (!entry) notFound();

  const metadata = pageMetadata(
    entry.title,
    entry.description.trim() || entry.title,
    '/' + kind + '/' + encodeURIComponent(slug),
  );
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: 'article',
      tags: entry.tags,
      images:
        entry.image && (metadataBase || httpUrl(entry.image))
          ? [entry.image]
          : undefined,
    },
  };
}
