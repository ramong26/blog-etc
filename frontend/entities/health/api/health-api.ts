import ky from 'ky';

import { getApiUrl } from '@/shared/lib/getApiUrl';

export const getHealth = () =>
  ky.get(getApiUrl('/health'), { cache: 'no-store' });
