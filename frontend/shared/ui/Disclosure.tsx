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
  return <Collapsible.Root className="mb-1" defaultOpen={defaultOpen}>{children}</Collapsible.Root>;
}

export function DisclosureTrigger({ children }: DisclosureProps) {
  return (
    <Collapsible.Trigger className="group/disclosure inline-flex min-h-11 cursor-pointer items-center gap-2 text-start text-15 font-semibold text-ink-black hover:text-blue-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500">
      <svg aria-hidden="true" className="size-4 shrink-0 text-ash transition-transform duration-200 ease-[ease] group-data-[state=open]/disclosure:rotate-90 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m9 6 6 6-6 6" />
      </svg>
      {children}
    </Collapsible.Trigger>
  );
}

export function DisclosureContent({ children }: DisclosureProps) {
  return (
    <Collapsible.Content className={`overflow-hidden motion-reduce:animate-none! ${styles.content}`}>
      <div className="ms-[7px] mb-4 flow-root border-s border-mist ps-4 pt-1 pb-1.5 [&>:first-child]:mt-0 [&>:last-child]:mb-0">{children}</div>
    </Collapsible.Content>
  );
}
