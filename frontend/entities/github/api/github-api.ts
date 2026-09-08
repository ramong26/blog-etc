import ky from 'ky';

import { getApiUrl } from '@/shared/lib/getApiUrl';

import type { GithubProfileOverviewRes } from '../model/github-type';

export const getGithubProfileOverview = () =>
  ky
    .get(getApiUrl('/github/profile-overview'))
    .json<GithubProfileOverviewRes>();
