/**
 * Single source of truth for every fact and every link on this site.
 *
 * Ground rules for anything added here:
 *  - Only public repositories are named or linked. Private work is described
 *    generically — no repo names, no client names, no URLs.
 *  - No invented employers, job titles, dates, metrics or credentials.
 */

export const site = {
  name: 'Utkarsh Singh',
  handle: 'xcrescent',
  /** Short role line. Deliberately plain — no seniority or tenure claims. */
  role: 'Software engineer',
  location: 'India',
  url: 'https://xcrescent.me',
  description:
    'Utkarsh Singh (xcrescent) — software engineer in India working on agent tooling for Claude, Next.js products, Flutter apps and computer vision.',
  /**
   * Committed static card image (see `scripts/generate-og.mjs`). A real `.png`
   * URL, because GitHub Pages serves extensionless files as octet-stream and
   * social scrapers reject those.
   */
  ogImage: '/og.png',
} as const;

/**
 * Per-page metadata. Next merges `openGraph`/`twitter` shallowly — a child that
 * declares either one replaces the parent's whole object — so every page has to
 * restate the card image. This builds it once.
 */
export function pageMetadata({
  title,
  description,
  path,
  ogType = 'website',
}: {
  title: string;
  description: string;
  /** Site-root-relative, with a trailing slash, e.g. `/work/`. */
  path: string;
  ogType?: 'website' | 'profile';
}) {
  const fullTitle = `${title} — ${site.name}`;
  const images = [
    { url: site.ogImage, width: 1200, height: 630, alt: `${site.name} — ${site.role}` },
  ];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: ogType,
      siteName: site.name,
      locale: 'en_US',
      title: fullTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title: fullTitle,
      description,
      images: [site.ogImage],
    },
  };
}

export type Link = {
  label: string;
  href: string;
  /** Shown next to the label in the footer/contact list. */
  note?: string;
};

export const links: readonly Link[] = [
  { label: 'Email', href: 'mailto:usjadon19@gmail.com', note: 'usjadon19@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/xcrescent', note: '@xcrescent' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/utkarsh-singh-jadon' },
  { label: 'X', href: 'https://twitter.com/utkarsh35196306' },
  { label: 'Medium', href: 'https://medium.com/@usjadon19' },
  { label: 'dev.to', href: 'https://dev.to/xcrescent' },
  {
    label: 'Play Store',
    href: 'https://play.google.com/store/apps/developer?id=Utkarsh+Singh',
    note: 'published apps',
  },
];

export type WorkItem = {
  title: string;
  /** One line for the home page. */
  summary: string;
  /** Longer body for /work. */
  body: readonly string[];
  tags: readonly string[];
  /** True when the code is not public — never link or name these. */
  private: boolean;
};

/**
 * What the current hours actually go to. Mirrors the profile README so the two
 * do not drift. Every entry here is private work, described without naming the
 * repository, the client, or the product where it is not already public.
 */
export const work: readonly WorkItem[] = [
  {
    title: 'Multi-agent tooling for Claude',
    summary:
      'A supervisor that runs headless Claude workers, answers their prompts from a memory store, and resumes them after failure.',
    body: [
      'A Python supervisor spawns a headless Claude worker per task. When a worker stops to ask a question, the supervisor answers it from a memory store instead of waiting on a human, and it can resume a worker that has failed part-way through.',
      'Alongside it, a small TypeScript CLI over the Claude Agent SDK for unattended runs. Both are private while the design settles — the interesting problem is not the wrapper, it is deciding what a worker is allowed to do without a person in the loop.',
    ],
    tags: ['Python', 'TypeScript', 'Claude Agent SDK'],
    private: true,
  },
  {
    title: 'Next.js 16 products',
    summary:
      'An academy platform, an invite-only members portal, and a play-money sportsbook demo — all close to launch.',
    body: [
      'An academy platform on Prisma and the AI SDK: notifications, alerts, ICS export, a forum and business metrics. It is currently working through a go-live checklist rather than growing new features.',
      'An invite-only members portal with a family tree and next-intl internationalisation.',
      'A virtual sportsbook demo — play money, no real wagering — with live-drifting odds, parlays, cash-out and a leaderboard on a Postgres backend.',
      'These are private client and pre-launch codebases, so there is nothing to link yet. Happy to walk through any of them.',
    ],
    tags: ['Next.js 16', 'React', 'Prisma', 'Drizzle', 'Postgres', 'Tailwind'],
    private: true,
  },
  {
    title: 'A production Flutter app',
    summary:
      'A coaching-academy app on Firebase that ships real store releases, mid-way through a Riverpod migration.',
    body: [
      'A coaching-academy app built on Flutter and Firebase. It ships store releases on a real cadence — around 270 commits so far — and is currently mid-way through a Riverpod migration and an accessibility pass.',
      'It is the codebase that keeps me honest about the difference between a demo and something people open every day.',
    ],
    tags: ['Flutter', 'Dart', 'Firebase', 'Riverpod'],
    private: true,
  },
  {
    title: 'Computer vision for warehouses',
    summary:
      'Stock monitoring from existing CCTV — detection and tracking, an open-vocabulary pipeline, and a dashboard.',
    body: [
      'Warehouse stock monitoring built on top of cameras that are already installed. YOLO11 with ByteTrack for detection and tracking, an OWLv2 / SigLIP / Gemini Vision pipeline for open-vocabulary questions about what is on a shelf, and support for CP Plus and Dahua camera stacks.',
      'The operator-facing side is a Flask and React dashboard. Private, and the model layer is due a re-baseline — vision models moved considerably while this sat still.',
    ],
    tags: ['Python', 'PyTorch', 'Flask', 'React'],
    private: true,
  },
];

export type Project = {
  name: string;
  href: string;
  description: string;
  tags: readonly string[];
};

/** Public repositories only. Everything here is linkable. */
export const projects: readonly Project[] = [
  {
    name: 'junk-cleaner',
    href: 'https://github.com/xcrescent/junk-cleaner',
    description:
      'A macOS app that finds and clears junk across 17 categories, including the caches developer tools leave behind.',
    tags: ['Swift', 'macOS'],
  },
  {
    name: 'prettier-gate',
    href: 'https://github.com/xcrescent/prettier-gate',
    description:
      'A VS Code extension: format-on-save with Prettier, plus a status-bar indicator showing whether the current file is compliant.',
    tags: ['TypeScript', 'VS Code'],
  },
  {
    name: 'terminal-sounds',
    href: 'https://github.com/xcrescent/terminal-sounds',
    description:
      'Plays sounds on terminal and CLI events, so a long build can tell you it finished. Published, with a release workflow.',
    tags: ['TypeScript', 'CLI'],
  },
  {
    name: 'claude-sub-chat',
    href: 'https://github.com/xcrescent/claude-sub-chat',
    description:
      'A CLI chat that routes Claude Agent SDK calls through a Claude Code subscription OAuth token instead of an API key.',
    tags: ['TypeScript', 'Claude Agent SDK'],
  },
];

/** Grouped for the About page. Order is roughly "how often I reach for it". */
export const stack: readonly { group: string; items: readonly string[] }[] = [
  { group: 'Web', items: ['TypeScript', 'Next.js 16', 'React', 'Tailwind CSS'] },
  { group: 'Backend & data', items: ['Python', 'FastAPI', 'Postgres', 'Prisma', 'Drizzle', 'Firebase'] },
  { group: 'Mobile', items: ['Flutter', 'Dart', 'Riverpod'] },
  { group: 'ML', items: ['PyTorch', 'YOLO11', 'Hugging Face Transformers'] },
  { group: 'Other', items: ['Swift (macOS tooling)', 'Rust', 'Terraform'] },
];
