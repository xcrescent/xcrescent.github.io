import type { Metadata } from 'next';
import Link from 'next/link';
import { links, projects, site, work } from '@/content/site';

export const metadata: Metadata = {
  // Home keeps the default title from the layout template.
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="intro">
        <h1 id="intro" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {site.name}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {site.role} in {site.location}. Most of my time in 2026 goes to agent tooling for
          Claude, Next.js products that are close to launch, and a Flutter app that ships
          real releases.
        </p>
      </section>

      <section aria-labelledby="now" className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="now" className="text-xl font-semibold tracking-tight">
            What I&rsquo;m building now
          </h2>
          <Link href="/work/" className="text-sm text-accent underline-offset-4 hover:underline">
            More detail
          </Link>
        </div>
        <ul className="mt-6 space-y-6">
          {work.map((item) => (
            <li key={item.title}>
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-1 leading-relaxed text-muted">{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="oss" className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="oss" className="text-xl font-semibold tracking-tight">
            Public things you can actually use
          </h2>
          <Link
            href="/open-source/"
            className="text-sm text-accent underline-offset-4 hover:underline"
          >
            All repos
          </Link>
        </div>
        <ul className="mt-6 space-y-5">
          {projects.map((project) => (
            <li key={project.name}>
              <a
                href={project.href}
                className="font-mono text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                {project.name}
              </a>
              <p className="mt-1 leading-relaxed text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="contact" className="mt-14">
        <h2 id="contact" className="text-xl font-semibold tracking-tight">
          Elsewhere
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-accent underline-offset-4 hover:underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Most of what I build is in private repositories — client work and things not ready
          to be public yet. Happy to walk through any of it.
        </p>
      </section>
    </>
  );
}
