import ky from 'ky';

import type { PostListRes } from '../model/posts-type';

export const getPostList = async (): Promise<PostListRes[]> => {
  return ky
    .post('/api/posts', {
      json: {
        page: 1,
        limit: 10,
      },
    })
    .json<PostListRes[]>();
};
