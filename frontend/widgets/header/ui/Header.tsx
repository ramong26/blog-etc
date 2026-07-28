'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@repo/ui';

import { HEADER_MENU, HeaderMenuItemType } from '../model/header-menu';

export function Header() {
  const pathName = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full items-center justify-end px-100 py-8">
      <nav className="flex w-fit max-w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/20 p-2 whitespace-nowrap backdrop-blur-sm">
        {HEADER_MENU.map((menuItem) => (
          <HeaderMenu
            key={menuItem.href}
            item={menuItem}
            isActive={pathName === menuItem.href}
          />
        ))}
      </nav>
    </header>
  );
}

interface HeaderMenuProps {
  item: HeaderMenuItemType;
  isActive: boolean;
}
function HeaderMenu({ item, isActive }: HeaderMenuProps) {
  return (
    <Link
      href={item.href}
      className={cn(
        'relative px-3 py-2 text-2xl font-light text-white/70 transition-colors duration-200',
        'after:absolute after:top-1/2 after:right-0 after:h-5 after:w-px after:-translate-y-1/2 after:bg-white/30 last:after:hidden',
        'hover:text-white focus-visible:text-white focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none',
        isActive && 'text-white',
      )}
    >
      {item.label}
    </Link>
  );
}
