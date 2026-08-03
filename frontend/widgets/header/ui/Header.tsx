'use client';

import Link from 'next/link';
import { Fragment } from 'react';

import { cn } from '@/shared/lib/cn';

import { HEADER_MENU, HeaderMenuType } from '../model/header-menu';

export function Header() {
  return (
    <header className="fixed inset-x-0 bottom-0 z-10 mx-auto w-full py-2">
      <nav className="mx-auto w-fit rounded-full border border-[#d8d8d8] bg-white px-3">
        <HeaderMenu item={HEADER_MENU} />
      </nav>
    </header>
  );
}

interface HeaderMenuProps {
  item: HeaderMenuType;
}
function HeaderMenu({ item }: HeaderMenuProps) {
  return (
    <div className="flex w-fit items-center justify-center gap-1 transition-all duration-200 hover:gap-2">
      {item.map((menuItem, index) => {
        const menuContent = (
          <>
            <span
              className={cn(
                'inline-flex rounded-full p-4 group-hover:bg-gray-100',
                menuItem.color,
              )}
            >
              <menuItem.icon size={20} />
            </span>
            <span
              className={cn(
                'absolute bottom-full left-1/2 -translate-x-1/2 -translate-y-2 rounded-md px-2 py-1 text-12 text-white opacity-0 transition-opacity duration-200',
                'group-hover:opacity-100',
                menuItem.tooltipColor,
              )}
            >
              {menuItem.label}
            </span>
          </>
        );

        return (
          <Fragment key={menuItem.href}>
            {(index === 1 || index === item.length - 1) && (
              <span aria-hidden className="h-8 w-px bg-border" />
            )}
            {menuItem.href.startsWith('http') ? (
              <a
                href={menuItem.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative py-2 text-14 font-medium transition-all duration-200"
              >
                {menuContent}
              </a>
            ) : (
              <Link
                href={menuItem.href}
                className="group relative py-2 text-14 font-medium transition-all duration-200"
              >
                {menuContent}
              </Link>
            )}
          </Fragment>
        );
      })}
    </div>
  );
}

// https://fezex.vercel.app/
