'use client';

import { skipToken, useQuery } from '@tanstack/react-query';

import {
  contentQueryKeys,
  type ContentKind,
  type ContentSummary,
} from '@/shared/model/mdx-content';

export function useContentSummaries(kind: ContentKind) {
  const { data = [] } = useQuery<ContentSummary[]>({
    queryKey: contentQueryKeys.list(kind),
    queryFn: skipToken,
    staleTime: Infinity,
  });
  return data;
}
