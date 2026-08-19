'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/shared/lib/cn';

import {
  HEADER_MENU,
  HeaderMenuItemType,
  HeaderMenuType,
} from '../model/header-menu';

export function Header() {
  return (
    <header className="sticky top-0 z-50 mx-auto flex w-full max-w-3xl bg-white py-6 transition-all duration-200">
      <nav className="flex w-full items-center justify-between whitespace-nowrap">
        <HeaderMenu item={HEADER_MENU} />
        <Auth />
      </nav>
    </header>
  );
}

interface HeaderMenuProps {
  item: HeaderMenuType;
}
function HeaderMenu({ item }: HeaderMenuProps) {
  const pathName = usePathname();

  return (
    <div className="flex gap-2">
      {item.map((menuItem: HeaderMenuItemType) => (
        <Link
          key={menuItem.href + menuItem.label}
          href={menuItem.href}
          className={cn(
            'relative text-center text-body-sm transition-all duration-200',
            'before:absolute before:right-2 before:bottom-0 before:left-2 before:h-px before:origin-left before:scale-x-0 before:bg-dusk before:transition-transform before:duration-200 hover:before:scale-x-100 focus-visible:before:scale-x-100 md:before:right-3 md:before:left-3',
            'hover:text-dusk focus-visible:text-dusk focus-visible:ring-2',
            'px-2 py-1.5 md:px-3 md:py-2',
            pathName === menuItem.href
              ? 'font-semibold text-twilight'
              : 'font-medium text-ash',
          )}
        >
          {menuItem.label}
        </Link>
      ))}
    </div>
  );
}

function Auth() {
  return (
    <Link
      href="/auth/sign-in"
      className={cn(
        'relative text-center text-body-sm transition-all duration-200',
        'before:absolute before:right-2 before:bottom-0 before:left-2 before:h-px before:origin-left before:scale-x-0 before:bg-dusk before:transition-transform before:duration-200 hover:before:scale-x-100 focus-visible:before:scale-x-100 md:before:right-3 md:before:left-3',
        'hover:text-dusk focus-visible:text-dusk focus-visible:ring-2',
        'px-2 py-1.5 md:px-3 md:py-2',
      )}
    >
      Sign In
    </Link>
  );
}
