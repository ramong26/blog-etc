import ky from 'ky';

import type { ProjectListRes } from '../model/project-type';

export const getProjectList = () =>
  ky.get('/api/project/list').json<ProjectListRes[]>();
