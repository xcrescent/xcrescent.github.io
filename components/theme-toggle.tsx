'use client';

import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

const ORDER: readonly Theme[] = ['system', 'light', 'dark'];

const LABEL: Record<Theme, string> = {
  system: 'System',
  light: 'Light',
  dark: 'Dark',
};

function stored(): Theme {
  const value = localStorage.getItem('theme');
  return value === 'light' || value === 'dark' ? value : 'system';
}

function apply(theme: Theme) {
  const dark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
}

/**
 * Three-state theme control: System -> Light -> Dark -> System.
 *
 * A real <button>, so Tab reaches it and Enter/Space activate it for free. The
 * label is blank until hydration (the server cannot know the stored choice),
 * but the button stays enabled and `cycle()` reads localStorage directly, so a
 * click landing before hydration still does the right thing.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(stored());
    setMounted(true);

    // Follow the OS, but only while the user is actually on "system".
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (localStorage.getItem('theme') === null) apply('system');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  function cycle() {
    const next = ORDER[(ORDER.indexOf(stored()) + 1) % ORDER.length];
    setTheme(next);
    if (next === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
    apply(next);
  }

  return (
    <>
      <button
        type="button"
        onClick={cycle}
        className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-text"
        aria-label={
          mounted
            ? `Colour theme: ${LABEL[theme]}. Activate to change.`
            : 'Change colour theme'
        }
      >
        <ThemeIcon theme={theme} />
        <span suppressHydrationWarning>{mounted ? LABEL[theme] : 'Theme'}</span>
      </button>
      {/* Announces the new state; a change to a button's own accessible name
          is not reliably read out, a status region is. */}
      <span role="status" className="sr-only">
        {mounted ? `Colour theme: ${LABEL[theme]}` : ''}
      </span>
    </>
  );
}

function ThemeIcon({ theme }: { theme: Theme }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: 'false' as const,
  };

  if (theme === 'dark') {
    return (
      <svg {...common}>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
    );
  }
  if (theme === 'light') {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="2" y="4" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}
