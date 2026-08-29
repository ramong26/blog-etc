import { queryKeys } from '@/shared/constants/queryKey';

import { getProjectList } from './project-api';

export const getProjectListQuery = () => ({
  queryKey: queryKeys.projects.lists(),
  queryFn: getProjectList,
});
