'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ROUTES } from '@/shared/constants/route';

import { HEADER_MENU } from '../model/header-menu';

export function Header() {
  const pathName = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-mist bg-parchment/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-14 w-full max-w-3xl flex-wrap items-center justify-between gap-x-2 px-4 sm:min-h-16 sm:px-6">
        <Link
          href={ROUTES.HOME}
          aria-current={pathName === ROUTES.HOME ? 'page' : undefined}
          className="flex min-h-11 items-center text-base font-bold tracking-tight whitespace-nowrap text-ink-black focus-visible:outline-2 focus-visible:outline-blue-700"
        >
          Blog Etc.
        </Link>
        <nav aria-label="주요 메뉴" className="flex flex-wrap items-center">
          {HEADER_MENU.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathName === href ? 'page' : undefined}
              className="relative flex min-h-11 items-center px-1.5 text-[13px] font-medium text-ash before:absolute before:right-1.5 before:bottom-1 before:left-1.5 before:h-px before:origin-left before:scale-x-0 before:bg-dusk motion-safe:before:transition-transform motion-safe:before:duration-200 hover:text-ink-black hover:before:scale-x-100 focus-visible:outline-2 focus-visible:outline-blue-700 focus-visible:before:scale-x-100 aria-[current=page]:font-semibold aria-[current=page]:text-ink-black sm:px-2.5 sm:text-body-sm sm:before:right-2.5 sm:before:left-2.5"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
