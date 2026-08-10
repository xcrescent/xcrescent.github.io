# xcrescent.me

Personal site for Utkarsh Singh — [xcrescent.me](https://xcrescent.me).

A Next.js 16 static export styled with Tailwind CSS v4. No webfonts, no analytics,
no animation libraries: real HTML that a crawler and a screen reader can both read.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export -> out/
npm run start      # serve out/ locally (npx serve)
npm run typecheck  # tsc --noEmit
```

## How it is built

| | |
|---|---|
| Framework | Next.js 16, App Router, `output: 'export'` |
| Styling | Tailwind CSS v4 (CSS-first config in `app/globals.css`) |
| Fonts | System font stack — zero font requests |
| Build output | `out/` |
| Runtime JS | ~140 KB gzipped (the App Router baseline; the polyfill chunk is `nomodule`) |

### Where things live

```
app/                 routes; one folder per page, each with its own metadata
  layout.tsx         shell, site-wide metadata, JSON-LD, no-flash theme script
  page.tsx           /
  work/              /work/          — current projects, described generically
  open-source/       /open-source/   — public repositories only
  about/             /about/
  sitemap.ts         -> /sitemap.xml
  robots.ts          -> /robots.txt
  globals.css        Tailwind import, theme tokens, base styles
components/          site header, footer, theme toggle
content/site.ts      ALL copy, links and facts — one file, edit this
public/              static assets, CNAME, .nojekyll, og.png
scripts/             one-off generators (Open Graph card)
legacy-flutter/      the previous Flutter Web implementation (see below)
```

**Editing content:** everything the site says lives in `content/site.ts`. The two
rules encoded there are worth keeping:

- Only **public** repositories are named or linked. Private work — client projects
  and unreleased products — is described generically, with no repo names or URLs.
- No invented employers, job titles, dates, metrics or credentials.

### The Open Graph card

`public/og.png` is a committed 1200×630 PNG. Regenerate it after changing the
name, role or tagline:

```bash
node scripts/generate-og.mjs
```

It is a script rather than an `app/opengraph-image.tsx` route on purpose: that
convention produces an *extensionless* URL (`/opengraph-image`), which GitHub
Pages serves as `application/octet-stream` and social scrapers reject.

### Accessibility and SEO

- Semantic landmarks (`header` / `nav` / `main` / `footer`), one `h1` per page,
  a skip-to-content link, and `aria-current="page"` on the active nav item.
- A visible focus ring on every focusable element; `prefers-reduced-motion` honoured.
- Three-state theme control (System / Light / Dark) as a real `<button>`, with an
  inline pre-paint script so there is no flash of the wrong theme.
- Per-page `<title>`, description, canonical URL, Open Graph and Twitter card
  metadata; `Person` JSON-LD in the layout; `sitemap.xml` and `robots.txt`.

## Deployment

GitHub Pages serves this repository at the apex custom domain **xcrescent.me**
(`public/CNAME`, copied to `out/CNAME` by the build).

- **Build output:** `out/` — that directory *is* the site. Publish its contents at
  the domain root.
- **Base path:** none. The site is served from `/`, both on the custom domain and
  on the `xcrescent.github.io` user-site fallback, so `next.config.ts` sets no
  `basePath` or `assetPrefix`. If this ever moves to a project page served from
  `/<repo>/`, both must be set.
- **`out/.nojekyll`** stops Pages passing the export through Jekyll (which would
  otherwise drop the `_next/` directory).
- `trailingSlash: true` makes the exported URLs match what Pages actually serves
  (`/about/` → `about/index.html`), avoiding a redirect hop.
- `out/404.html` is picked up by Pages as the not-found page.

### CI

[`.github/workflows/build.yml`](.github/workflows/build.yml) type-checks, builds the
export, asserts the expected files exist, and uploads `out/` as an artifact.

**It does not deploy.** The Pages deploy job is written out but commented at the
bottom of that file; enabling it also means switching Settings → Pages → Source to
"GitHub Actions". The previous Flutter workflow pushed to a `gh-pages` branch — if
that is still how Pages is configured, publish `out/` there instead.

## The previous site

This repository was a Flutter Web app until August 2026. Flutter Web is the wrong
tool for a personal site — a multi-megabyte bundle, no crawlable text, and poor
screen-reader support for what is fundamentally a few pages of prose.

The Flutter source has been **moved, not deleted**: it is intact under
[`legacy-flutter/`](legacy-flutter/), including `pubspec.yaml`, `lib/`, `test/`,
`web/` and `assets/`. Its copy — the bio, the links, the contact details — was
lifted into `content/site.ts` and rewritten; the placeholder project list that
shipped with the template was dropped rather than carried forward.

Nothing in `legacy-flutter/` is part of the build. It is excluded from
`tsconfig.json` and ignored by Next.
