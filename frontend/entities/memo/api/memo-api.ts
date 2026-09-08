import ky from 'ky';

import { getApiUrl } from '@/shared/lib/getApiUrl';

import type { MemoListRes } from '../model/memo-type';

export const getMemoList = () =>
  ky.get(getApiUrl('/memo/list')).json<MemoListRes[]>();
