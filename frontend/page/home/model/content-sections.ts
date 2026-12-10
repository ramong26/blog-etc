import type { ContentKind } from '@/shared/model/mdx-content';

interface HomeContentSection {
  kind: ContentKind;
  title: string;
  limit: number;
}

export const contentSections: HomeContentSection[] = [
  { kind: 'posts', title: 'Recent Posts', limit: 3 },
  { kind: 'notes', title: 'Recent Memos', limit: 4 },
  { kind: 'projects', title: 'Projects', limit: 3 },
];
