import 'server-only';

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';

export type ContentKind = 'posts' | 'notes' | 'projects';
export interface ContentEntry {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  body: string;
}

export async function getContent(kind: ContentKind): Promise<ContentEntry[]> {
  const directory = path.join(process.cwd(), 'content', kind);
  let files: string[];
  try {
    files = await readdir(directory);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
  const entries = await Promise.all(
    files
      .filter((file) => file.endsWith('.mdx'))
      .map(async (file) => {
        const { data, content } = matter(
          await readFile(path.join(directory, file), 'utf8'),
        );
        if (data.draft === true) return null;
        if (typeof data.title !== 'string' || !data.title.trim())
          throw new Error(`${file}: title is required`);
        const date =
          data.date instanceof Date
            ? data.date.toISOString().slice(0, 10)
            : String(data.date ?? '');
        return {
          slug: file.slice(0, -4),
          title: data.title,
          description:
            typeof data.description === 'string' ? data.description : '',
          date,
          tags: Array.isArray(data.tags)
            ? data.tags.filter((tag): tag is string => typeof tag === 'string')
            : [],
          body: content,
        };
      }),
  );
  return entries
    .filter((entry): entry is ContentEntry => entry !== null)
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
    );
}
