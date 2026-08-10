import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 leading-relaxed text-muted">
        That URL doesn&rsquo;t exist. It may have moved when this site was rebuilt.
      </p>
      <p className="mt-6">
        <Link href="/" className="text-accent underline-offset-4 hover:underline">
          Go back home
        </Link>
      </p>
    </>
  );
}
