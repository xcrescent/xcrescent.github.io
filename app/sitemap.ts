import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// Required by `output: 'export'` — see the note in `app/robots.ts`.
export const dynamic = 'force-static';

/**
 * Emitted as a static `/sitemap.xml` by `output: 'export'`.
 * Paths carry a trailing slash to match `trailingSlash: true`.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${site.url}/`, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/work/`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    {
      url: `${site.url}/open-source/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    { url: `${site.url}/about/`, lastModified, changeFrequency: 'yearly', priority: 0.6 },
  ];
}
