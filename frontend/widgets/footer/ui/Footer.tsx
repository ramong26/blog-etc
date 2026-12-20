import Link from 'next/link';

import { siteTitle } from '@/shared/constants/site';
import { cn } from '@/shared/lib/cn';

import { FOOTER_LINKS } from '../model/footer-links';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-mist bg-ink-black">
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-6 sm:px-6 sm:py-8">
        <p className="text-15 font-medium text-mist">
          © {new Date().getFullYear()} {siteTitle}
        </p>

        <nav aria-label="소셜 링크">
          <ul className="flex items-center gap-1">
            {FOOTER_LINKS.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <Link
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    href.startsWith('http') ? 'noopener noreferrer' : undefined
                  }
                  aria-label={label}
                  className={cn(
                    'flex size-11 items-center justify-center rounded-md text-mist hover:text-paper',
                    'focus-visible:outline-2 focus-visible:outline-signal-blue',
                  )}
                >
                  <Icon aria-hidden="true" className="size-[18px]" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
