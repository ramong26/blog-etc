import { queryKeys } from '@/shared/constants/queryKey';

import { getPostList } from './posts-api';

export const useGetPostListQuery = () => {
  return {
    queryKey: queryKeys.posts.lists(),
    queryFn: getPostList,
  };
};
