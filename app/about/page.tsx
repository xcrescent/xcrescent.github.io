import type { Metadata } from 'next';
import Image from 'next/image';
import { links, pageMetadata, site, stack } from '@/content/site';

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'About Utkarsh Singh (@xcrescent) — software engineer in India. What I work on, what I reach for, and how to get in touch.',
  path: '/about/',
  ogType: 'profile',
});

export default function AboutPage() {
  return (
    <>
      <div className="flex items-center gap-4">
        <Image
          src="/profile.jpg"
          alt=""
          width={56}
          height={56}
          className="h-14 w-14 rounded-full object-cover"
          priority
        />
        <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      </div>

      <div className="mt-8 space-y-5 leading-relaxed text-muted">
        <p>
          I&rsquo;m {site.name} — {site.handle} on most places. I&rsquo;m a {site.role.toLowerCase()}{' '}
          in {site.location}, and I mostly build product: web apps that people log into,
          mobile apps that ship to a store, and the tooling that makes building them faster.
        </p>
        <p>
          Lately that means agent tooling — supervising headless Claude workers so a long
          task can run without someone babysitting it — alongside Next.js products going
          through their go-live checklists, and a Flutter app on a real release cadence.
          Before that, a lot of Flutter client work, a couple of Express and Mongo backends,
          and a computer-vision system that reads stock levels off warehouse CCTV.
        </p>
        <p>
          Most of my repositories are private, because most of my work is client work or
          not ready yet. The public ones are the small finished tools.
        </p>
      </div>

      <section aria-labelledby="stack" className="mt-12">
        <h2 id="stack" className="text-xl font-semibold tracking-tight">
          What I reach for
        </h2>
        <dl className="mt-6 space-y-4">
          {stack.map((group) => (
            <div key={group.group} className="sm:flex sm:gap-6">
              <dt className="text-sm font-medium sm:w-36 sm:shrink-0">{group.group}</dt>
              <dd className="mt-1 text-muted sm:mt-0">{group.items.join(' · ')}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="get-in-touch" className="mt-12">
        <h2 id="get-in-touch" className="text-xl font-semibold tracking-tight">
          Get in touch
        </h2>
        <dl className="mt-6 space-y-3">
          {links.map((link) => (
            <div key={link.href} className="sm:flex sm:gap-6">
              <dt className="text-sm font-medium sm:w-36 sm:shrink-0">{link.label}</dt>
              <dd className="mt-1 sm:mt-0">
                <a href={link.href} className="text-accent underline-offset-4 hover:underline">
                  {link.note ?? link.href.replace(/^https?:\/\//, '')}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="colophon" className="mt-12">
        <h2 id="colophon" className="text-xl font-semibold tracking-tight">
          Colophon
        </h2>
        <p className="mt-4 leading-relaxed text-muted">
          This site is a Next.js static export styled with Tailwind CSS, served from GitHub
          Pages. No webfonts, no analytics, no animation libraries — the system font stack
          and a couple of kilobytes of CSS. It replaced a Flutter Web build of the same
          site, which is still in the repository under{' '}
          <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-sm">
            legacy-flutter/
          </code>
          .
        </p>
      </section>
    </>
  );
}
