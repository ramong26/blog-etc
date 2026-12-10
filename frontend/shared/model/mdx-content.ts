export type ContentKind = 'posts' | 'notes' | 'projects';

export interface ContentSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  category?: string;
}

export interface ContentEntry extends ContentSummary {
  body: string;
}

export const contentQueryKeys = {
  list: (contentKind: ContentKind) => ['content', contentKind, 'list'] as const,
};
