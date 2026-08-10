/**
 * Regenerates `public/og.png` (the Open Graph / Twitter card image).
 *
 *   node scripts/generate-og.mjs
 *
 * Deliberately a one-off script rather than an `app/opengraph-image.tsx` route:
 * that convention exports an *extensionless* URL (`/opengraph-image`), which
 * GitHub Pages serves as `application/octet-stream`, and social scrapers reject
 * it. A committed `.png` is served with the right content type and costs the
 * build nothing.
 *
 * Run this again if the name, role or tagline in `content/site.ts` changes.
 */
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { ImageResponse } from 'next/og.js';

const NAME = 'Utkarsh Singh';
const HANDLE = 'xcrescent';
const TAGLINE =
  'Software engineer in India. Agent tooling, Next.js products, Flutter, computer vision.';
const DOMAIN = 'xcrescent.me';

// Satori treats sibling text nodes as separate flex items, so each line is a
// single pre-joined string and every container declares its display.
const image = new ImageResponse(
  {
    type: 'div',
    props: {
      style: {
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        background: '#1b1d22',
        color: '#eef0f4',
      },
      children: [
        { type: 'div', props: { style: { display: 'flex', fontSize: 34, color: '#8fb4ff' }, children: HANDLE } },
        { type: 'div', props: { style: { display: 'flex', marginTop: 24, fontSize: 88, fontWeight: 700 }, children: NAME } },
        { type: 'div', props: { style: { display: 'flex', marginTop: 24, fontSize: 36, color: '#a3a9b5', lineHeight: 1.35 }, children: TAGLINE } },
        { type: 'div', props: { style: { display: 'flex', marginTop: 48, fontSize: 30, color: '#8fb4ff' }, children: DOMAIN } },
      ],
    },
  },
  { width: 1200, height: 630 },
);

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
await writeFile(out, Buffer.from(await image.arrayBuffer()));
console.log(`wrote ${out}`);
