import { links, site } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto max-w-3xl px-5 py-10">
        <h2 className="sr-only">Site links</h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted underline-offset-4 hover:text-text hover:underline"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-muted">
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and Tailwind,
          exported as static HTML.
        </p>
      </div>
    </footer>
  );
}
