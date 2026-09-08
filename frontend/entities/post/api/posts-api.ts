import ky from 'ky';

import { getApiUrl } from '@/shared/lib/getApiUrl';

import type { PostListRes } from '../model/posts-type';

export const getPostList = async (): Promise<PostListRes[]> => {
  return ky
    .get(getApiUrl('/post/list'), {
      searchParams: {
        page: 1,
        limit: 10,
      },
    })
    .json<PostListRes[]>();
};
