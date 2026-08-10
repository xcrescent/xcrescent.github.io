import type { Metadata } from 'next';
import { pageMetadata, projects } from '@/content/site';

export const metadata: Metadata = pageMetadata({
  title: 'Open source',
  description:
    'Public repositories by Utkarsh Singh (@xcrescent): junk-cleaner for macOS, the prettier-gate VS Code extension, terminal-sounds, and claude-sub-chat.',
  path: '/open-source/',
});

export default function OpenSourcePage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Open source</h1>
      <p className="mt-4 leading-relaxed text-muted">
        Small, finished tools that solve one problem each. These are the public
        repositories — everything is on{' '}
        <a
          href="https://github.com/xcrescent"
          className="text-accent underline-offset-4 hover:underline"
        >
          GitHub
        </a>
        .
      </p>

      <ul className="mt-12 space-y-8">
        {projects.map((project) => (
          <li key={project.name}>
            <h2 className="text-lg font-semibold tracking-tight">
              <a
                href={project.href}
                className="font-mono text-accent underline-offset-4 hover:underline"
              >
                {project.name}
              </a>
            </h2>
            <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Technologies: ${project.name}`}>
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-surface px-2 py-1 font-mono text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <p className="mt-12 text-sm leading-relaxed text-muted">
        I also keep a few small macOS menu-bar utilities — clipboard history, a system
        monitor — and a LAN scanning toolkit for my own use. Those repositories are private.
      </p>
    </>
  );
}
