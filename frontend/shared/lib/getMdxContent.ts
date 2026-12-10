import 'server-only';

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';

import type {
  ContentEntry,
  ContentKind,
  ContentSummary,
} from '../model/mdx-content';

async function getContent(contentKind: ContentKind): Promise<ContentEntry[]> {
  const contentDirectory = path.join(
    process.cwd(),
    'page',
    contentKind,
    'content',
  );
  let contentFileNames: string[];
  try {
    contentFileNames = await readdir(contentDirectory);
  } catch (error) {
    if (error instanceof Error && 'code' in error && error.code === 'ENOENT')
      return [];
    throw error;
  }

  const contentFileResults = await Promise.allSettled(
    contentFileNames
      .filter((fileName) => fileName.endsWith('.mdx'))
      .map(async (fileName) => {
        const fileSource = await readFile(
          path.join(contentDirectory, fileName),
          'utf8',
        );
        const { data: frontmatter, content: body } = matter(fileSource);
        if (frontmatter.draft === true) return null;
        if (
          typeof frontmatter.title !== 'string' ||
          !frontmatter.title.trim()
        ) {
          throw new Error(`${fileName}: title is required`);
        }
        const publishedDate =
          frontmatter.date instanceof Date
            ? frontmatter.date.toISOString().slice(0, 10)
            : String(frontmatter.date ?? '');
        return {
          slug: fileName.slice(0, -4),
          title: frontmatter.title,
          description:
            typeof frontmatter.description === 'string'
              ? frontmatter.description
              : '',
          date: publishedDate,
          category:
            typeof frontmatter.category === 'string'
              ? frontmatter.category
              : undefined,
          tags: Array.isArray(frontmatter.tags)
            ? frontmatter.tags.filter(
                (tag): tag is string => typeof tag === 'string',
              )
            : [],
          body,
        };
      }),
  );
  const failedFileResults = contentFileResults.filter(
    (result) => result.status === 'rejected',
  );
  if (failedFileResults.length > 0) {
    throw new AggregateError(
      failedFileResults.map((result) => result.reason),
      `Failed to read ${contentKind} content`,
    );
  }
  return contentFileResults
    .flatMap((result) =>
      result.status === 'fulfilled' && result.value ? [result.value] : [],
    )
    .sort(
      (firstEntry, secondEntry) =>
        secondEntry.date.localeCompare(firstEntry.date) ||
        firstEntry.title.localeCompare(secondEntry.title),
    );
}

export async function getContentEntry(contentKind: ContentKind, slug: string) {
  const entries = await getContent(contentKind);
  return entries.find((entry) => entry.slug === slug);
}

export async function getContentSummaries(
  contentKind: ContentKind,
): Promise<ContentSummary[]> {
  const contentEntries = await getContent(contentKind);
  return contentEntries.map(
    ({ slug, title, description, date, tags, category }) => ({
      slug,
      title,
      description,
      date,
      tags,
      category,
    }),
  );
}
