'use client';

import { useEffect } from 'react';

import { getHealth } from '@/entities/health';

export const useWakeUpServer = () => {
  useEffect(() => {
    void getHealth().catch(() => {});
  }, []);
};
