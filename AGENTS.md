# AGENTS.md

Guidance for AI coding agents (Claude Code, Codex, Cursor…) and humans working
in this repo. `CLAUDE.md` points here.

## What this repo is

The public **marketing site** for CADIEUX. Separate from the platform monorepo
`wanio/halo-health` (Expo app: sign-up, the assessment, all health data).

Hard rules:

- **No health data, no PII.** No forms that send or store personal or health
  information, no auth, no database. The contact form only composes an email
  in the visitor's own mail app. Anything more belongs in the platform.
- **CTAs go to the platform** through `platformLink()` / `platform.*` in
  `src/lib/env.ts` (or `platform:assessment` / `platform:sign-in` hrefs in
  content, resolved by `SmartLink`). Never hardcode platform URLs.
- **No secrets.** Only `NEXT_PUBLIC_*` env vars. Document any new one in
  `.env.example` and the README.
- Analytics or third-party scripts need explicit approval first.
- The site is `noindex` until the public launch (`robots` in the layout).

## Stack and versions

Next.js 16 (App Router, Turbopack, `src/proxy.ts`), React 19, TypeScript
(strict), Tailwind CSS v4, Motion (`motion/react`), GSAP (`@/lib/gsap`), Lenis,
Three.js + React Three Fiber. pnpm 10, Node 24.

## Commands

```bash
pnpm dev          # local dev
pnpm check        # format:check + lint + typecheck. Run before every commit.
pnpm build        # must pass; Vercel runs it
pnpm format       # fix formatting
```

## Design

- Figma file `R3ePEU2Lu231DCFewXHvMr`, page "Concept V" (140:573), mode
  "Mineral Spring · Blue": desktop homepage 140:667, mobile homepage 141:892,
  internal pages section 141:1340, footer pages 141:1341. Inner pages are
  designed for desktop only; phones reuse the mobile homepage patterns
  (compact rows, swipe carousels with pager dots, full-width buttons).
- Tokens: `src/styles/tokens.css` (palette `--ms-*`, semantic vars, and the
  `theme-navy` / `theme-sand` surfaces). Tailwind maps them in
  `src/app/globals.css`. Components use semantic classes; palette classes
  (`bg-navy`, `text-cream`…) are for brand art and text on photographs.
- Type utilities: `text-display`, `text-h2`, `text-statement`, `text-h3`,
  `text-card-title`, `text-title`, `text-quote`, `text-body-l`, `text-label`,
  `text-caption`. Serif = Cormorant Garamond, sans = Archivo (Inter covers
  Cyrillic). Fonts are self-hosted in `public/fonts` (`src/styles/fonts.css`).
  If you add a type utility, add it to the `font-size` group in
  `src/lib/utils.ts` too, or `cn()` will drop text colours next to it.
- Layout: `container-page`, `section-y`, `section-t`. Hover effects use the
  `hover-fine:` / `group-hover-fine:` variants so touch devices never get
  sticky hovers.
- Photos: `src/assets/photos` (static imports, `placeholder="blur"`).

## Languages

- `src/app/[lang]/` with `en` (default, unprefixed URLs), `sr` (Serbian,
  Latin) and `ru`. `src/proxy.ts` rewrites unprefixed paths to `/en`.
- Site chrome (`src/content/site.ts`) and the homepage (`src/content/home.ts`)
  are translated. Inner pages are English only for now and render
  `<LocaleNotice />`, which tells SR/RU visitors and offers a way back.
- Link inside the site with `SmartLink` / `Pill` and plain paths (`/journal`):
  they add the language prefix.

## Content

- Copy lives in `src/content/` (`home`, `site`, `programmes`, `organisations`,
  `journal`, `legal`), not in components.
- Copy rules: no statistics, partner names, approvals or testimonials unless
  confirmed; no age-reversal, detox or body-image claims; no pressure
  patterns; British spelling. Unknowns stay as visible `[PLACEHOLDER: …]`.
- Homepage hero film: set `heroVideo` in `src/content/home.ts` and put the
  file in `public/video/`; the slideshow then steps aside.

## Motion

- Primitives in `src/components/motion/`: `Reveal`, `RevealGroup`/`RevealItem`,
  `RevealLines`, `RevealWords`, `RevealRule`, `RevealFrame`, `Parallax`,
  `Magnetic`, `Slideshow` (Ken Burns hero), `Carousel` (phone swipe),
  `PageCurtain` (navy curtain between pages), `CursorFollower` (labels via
  `data-cursor="…"`). Use these before writing new animation code.
- The Mission helix (`src/components/three/helix-scene.tsx`) loads lazily,
  only when `useMotionBudget()` is `full`; otherwise the still photo stays.
- Respect reduced motion: `motion-safe:` / `motion-reduce:`,
  `useReducedMotion()`. Never render different markup for reduced motion
  during SSR; change styles only.

## Accessibility

WCAG 2.1 AA. Semantic HTML, one `h1` per page, visible focus, 44px touch
targets, alt text, `aria-pressed` / `aria-expanded` on toggles, pausable
slideshows. Check at 375px wide: no horizontal scroll, no dead ends.

## Git

- Branch from `main`, open a PR, checks must be green.
- Conventional-ish commit subjects (`feat:`, `fix:`, `chore:`, `docs:`).
