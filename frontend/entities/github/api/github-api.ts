import ky from 'ky';

import type { GithubProfileOverviewRes } from '../model/github-type';

export const getGithubProfileOverview = () =>
  ky.get('/api/github/profile-overview').json<GithubProfileOverviewRes>();
