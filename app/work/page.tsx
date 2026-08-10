import type { Metadata } from 'next';
import { pageMetadata, work } from '@/content/site';

export const metadata: Metadata = pageMetadata({
  title: 'Work',
  description:
    'What Utkarsh Singh is building in 2026: multi-agent tooling for Claude, Next.js 16 products, a production Flutter app, and computer vision for warehouses.',
  path: '/work/',
});

export default function WorkPage() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Work</h1>
      <p className="mt-4 leading-relaxed text-muted">
        The four things my hours actually go to. All of them are private repositories —
        client work, or products not yet public — so they are described here without names
        or links.
      </p>

      <div className="mt-12 space-y-12">
        {work.map((item) => (
          <article key={item.title} aria-labelledby={slug(item.title)}>
            <header className="flex flex-wrap items-center gap-3">
              <h2 id={slug(item.title)} className="text-xl font-semibold tracking-tight">
                {item.title}
              </h2>
              {item.private ? (
                <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                  Private repository
                </span>
              ) : null}
            </header>

            {item.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}

            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Technologies: ${item.title}`}>
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-surface px-2 py-1 font-mono text-xs text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}
