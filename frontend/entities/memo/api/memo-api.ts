import ky from 'ky';

import type { MemoListRes } from '../model/memo-type';

export const getMemoList = () => ky.get('/api/memo/list').json<MemoListRes[]>();
