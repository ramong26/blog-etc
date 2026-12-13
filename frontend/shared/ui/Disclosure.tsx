'use client';

import type { ReactNode } from 'react';
import { Collapsible } from 'radix-ui';

import styles from './Disclosure.module.css';

interface DisclosureProps {
  children: ReactNode;
}

interface DisclosureRootProps extends DisclosureProps {
  defaultOpen?: boolean;
}

export function DisclosureRoot({ children, defaultOpen }: DisclosureRootProps) {
  return <Collapsible.Root className={styles.root} defaultOpen={defaultOpen}>{children}</Collapsible.Root>;
}

export function DisclosureTrigger({ children }: DisclosureProps) {
  return (
    <Collapsible.Trigger className={`text-15 ${styles.trigger}`}>
      <svg aria-hidden="true" className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 6 6 6-6 6" />
      </svg>
      {children}
    </Collapsible.Trigger>
  );
}

export function DisclosureContent({ children }: DisclosureProps) {
  return (
    <Collapsible.Content className={styles.content}>
      <div className={styles.body}>{children}</div>
    </Collapsible.Content>
  );
}
