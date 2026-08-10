# CLAUDE.md

Guidance for Claude Code (claude.ai/code) when working in this repository.

## What this is

The personal site at **xcrescent.me** — Utkarsh Singh's public front door.
Rebuilt in August 2026 from Flutter Web to a Next.js 16 static export.

## Stack

Next.js 16 (App Router, `output: 'export'`) · React 19 · TypeScript · Tailwind CSS v4.
No webfonts, no analytics, no animation libraries.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export -> out/   (must pass)
npm run typecheck  # tsc --noEmit
npm run start      # serve out/ locally
node scripts/generate-og.mjs   # regenerate public/og.png
```

## Layout

- `app/` — routes, one folder per page, each with its own metadata
- `components/` — header, footer, theme toggle
- `content/site.ts` — **all** copy, links and facts; edit here first
- `public/` — static assets, `CNAME`, `.nojekyll`, `og.png`
- `scripts/` — one-off generators
- `legacy-flutter/` — the previous Flutter Web implementation, preserved

## Rules for content

- Only **public** repositories may be named or linked. Private work (client
  projects, unreleased products) is described generically — no repo names, no URLs.
- Never invent employers, job titles, dates, metrics or credentials.
- Keep voice and facts consistent with the profile README in the `xcrescent/xcrescent`
  repository; the two describe the same work.

## Facts worth knowing before you edit

- Deploys to GitHub Pages at the apex custom domain `xcrescent.me`, so there is
  **no base path**. Build output is `out/`.
- `.github/workflows/build.yml` builds and verifies the export but does **not**
  deploy; the deploy job is commented out deliberately.
- No LICENSE file.

## Status as of 2026-08-11

**BUILD** — rebuilt from Flutter Web to a Next.js static export. Keep the content
in `content/site.ts` current; that is usually the only file worth touching.
