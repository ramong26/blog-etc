import { queryKeys } from '@/shared/constants/queryKey';

import { getPostList } from './posts-api';

export const getPostListQuery = () => {
  return {
    queryKey: queryKeys.posts.lists(),
    queryFn: getPostList,
  };
};
