import ky from 'ky';

import { getApiUrl } from '@/shared/lib/getApiUrl';

import type { ProjectListRes } from '../model/project-type';

export const getProjectList = () =>
  ky.get(getApiUrl('/project/list')).json<ProjectListRes[]>();
