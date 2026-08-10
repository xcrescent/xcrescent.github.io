'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ThemeToggle } from '@/components/theme-toggle';
import { site } from '@/content/site';

const nav = [
  { href: '/', label: 'Home' },
  { href: '/work/', label: 'Work' },
  { href: '/open-source/', label: 'Open source' },
  { href: '/about/', label: 'About' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  // `trailingSlash: true` means usePathname() returns e.g. "/work/".
  const current = pathname.endsWith('/') ? pathname : `${pathname}/`;

  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-6 gap-y-3 px-5 py-4">
        <Link
          href="/"
          className="font-mono text-sm font-semibold tracking-tight hover:text-accent"
        >
          {site.handle}
        </Link>

        <nav aria-label="Primary" className="flex-1">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            {nav.map((item) => {
              const active = current === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={
                      active
                        ? 'text-text underline decoration-accent decoration-2 underline-offset-4'
                        : 'text-muted hover:text-text'
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
