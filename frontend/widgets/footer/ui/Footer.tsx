import Link from 'next/link';

import { cn } from '@/shared/lib/cn';

import { FOOTER_LINKS } from '../model/footer-links';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-mist bg-ink-black">
      <div
        className={cn(
          'mx-auto flex h-fit w-full max-w-3xl flex-col items-center gap-6 px-4 py-10',
          'sm:flex-row sm:items-end sm:justify-between sm:px-0',
        )}
      >
        <p className="flex h-10 items-center justify-center text-center text-subheading text-linen">
          © {new Date().getFullYear()} Blog Etc.
        </p>

        <nav aria-label="소셜 링크">
          <ul className="flex items-center gap-4">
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
                    'flex h-10 w-10 items-center justify-center rounded-md text-linen transition-all duration-150',
                    'hover:scale-120',
                    'focus-visible:ring-signal-blue focus-visible:outline-none',
                  )}
                >
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
