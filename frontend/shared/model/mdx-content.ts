export type ContentKind = 'posts' | 'notes' | 'projects';

export interface ContentSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category?: string;
  image?: string;
}

export interface ContentEntry extends ContentSummary {
  body: string;
  github?: string;
  website?: string;
  period?: string;
  projectType?: string;
  role?: string;
}

export const contentQueryKeys = {
  list: (contentKind: ContentKind) => ['content', contentKind, 'list'] as const,
};
