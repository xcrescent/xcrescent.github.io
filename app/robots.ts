import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

// Required by `output: 'export'` — metadata routes are treated as route
// handlers, and a static export needs them pinned to static.
export const dynamic = 'force-static';

/** Emitted as a static `/robots.txt` by `output: 'export'`. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
