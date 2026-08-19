import ky from 'ky';

import type { PostListRes } from '../model/posts-type';

export const getPostList = async (): Promise<PostListRes[]> => {
  return ky
    .get('/api/post/list', {
      searchParams: {
        page: 1,
        limit: 10,
      },
    })
    .json<PostListRes[]>();
};
