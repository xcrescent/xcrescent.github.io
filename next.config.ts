import type { NextConfig } from 'next';

/**
 * Static export for GitHub Pages.
 *
 * The site is served from the apex custom domain `xcrescent.me` (see
 * `public/CNAME`), so there is NO repository sub-path and therefore no
 * `basePath` / `assetPrefix`. If the custom domain is ever dropped and the
 * site falls back to `https://xcrescent.github.io/`, this repository is the
 * user site (`<user>.github.io`) which is also served from `/` — so a base
 * path is not needed in that case either.
 *
 * `next build` writes the deployable static site to `out/`.
 */
const nextConfig: NextConfig = {
  output: 'export',
  // GitHub Pages serves `/about/index.html` for `/about/`; trailing slashes
  // keep the exported URLs and the served URLs identical (no redirect hop).
  trailingSlash: true,
  images: {
    // No image optimisation server exists on GitHub Pages.
    unoptimized: true,
  },
  // Static hosts cannot set headers; `poweredByHeader` is moot but harmless.
  poweredByHeader: false,
};

export default nextConfig;
