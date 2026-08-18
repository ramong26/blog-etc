import { queryKeys } from '@/shared/constants/queryKey';

import { getGithubProfileOverview } from './github-api';

export const getGithubProfileOverviewQuery = () => {
  return {
    queryKey: queryKeys.github.profileOverview(),
    queryFn: getGithubProfileOverview,
  };
};
