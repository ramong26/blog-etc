import { queryKeys } from '@/shared/constants/queryKey';

import { getMemoList } from './memo-api';

export const getMemoListQuery = () => ({
  queryKey: queryKeys.memos.lists(),
  queryFn: getMemoList,
});
