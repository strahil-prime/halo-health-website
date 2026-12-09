# CADIEUX website

Public marketing site for CADIEUX: preventive health and longevity care.

This repo is **marketing only**. It holds no health data, no accounts and no
forms that send or store personal information. Every call to action links into
the platform app ([wanio/halo-health](https://github.com/wanio/halo-health)),
which owns sign-up, the assessment and all health data.

Live (soft launch, `noindex`): https://cadieux-marketing-website.vercel.app

## Stack

| Concern   | Library                                                                |
| --------- | ---------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) + TypeScript             |
| Styling   | [Tailwind CSS v4](https://tailwindcss.com) (CSS-first config)          |
| Animation | [Motion](https://motion.dev) (Framer Motion), [GSAP](https://gsap.com) |
| Scroll    | [Lenis](https://lenis.darkroom.engineering) smooth scroll              |
| 3D        | [Three.js](https://threejs.org) + React Three Fiber, lazy-loaded       |
| UI state  | [XState v5](https://stately.ai/docs/xstate)                            |
| Tooling   | pnpm 10, Node 24, ESLint 9, Prettier 3                                 |

## Getting started

Requires Node 24 (see `.nvmrc`) and Corepack.

```bash
corepack enable          # uses the pnpm version pinned in package.json
pnpm install
cp .env.example .env.local
pnpm dev                 # http://localhost:3000
```

## Scripts

| Script              | What it does                                |
| ------------------- | ------------------------------------------- |
| `pnpm dev`          | Dev server (Turbopack)                      |
| `pnpm build`        | Production build                            |
| `pnpm start`        | Serve the production build                  |
| `pnpm lint`         | ESLint, zero warnings allowed               |
| `pnpm lint:fix`     | ESLint with autofix                         |
| `pnpm typecheck`    | Generate route types, then `tsc --noEmit`   |
| `pnpm format`       | Prettier write (sorts Tailwind classes too) |
| `pnpm format:check` | Prettier check (used in CI)                 |
| `pnpm check`        | format:check + lint + typecheck             |

CI (`.github/workflows/ci.yml`) runs format check, lint, typecheck and build on
every push to `main` and every pull request.

## Environment

See `.env.example`. Only `NEXT_PUBLIC_*` values are used, because nothing on
this site is secret.

| Variable                    | Purpose                                                      |
| --------------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_PLATFORM_URL`  | Platform app that CTAs link to (default: the clickable demo) |
| `NEXT_PUBLIC_SITE_URL`      | Canonical URL of this site (metadata, OG tags)               |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact page address and form target (empty: placeholder)    |

## Project layout

```
src/
  app/[lang]/          routes for en (unprefixed), sr and ru; layout, 404
  proxy.ts             language routing (Next 16 "proxy", ex-middleware)
  components/
    brand/             logo, flags, pill buttons, icons, SmartLink
    site/              header, mobile menu, language switcher, footer, closing
    home/              homepage sections (hero, mission helix, programmes…)
    sections/          inner-page building blocks (PageHero, SplitFeature…)
    motion/            animation primitives (Reveal, Slideshow, Carousel…)
    three/             the live glass helix (lazy, still fallback)
  assets/photos/       photography (static imports)
  content/             all copy: site, home, programmes, organisations,
                       journal, legal
  lib/                 cn, env + platformLink(), i18n, metadata
  styles/              tokens.css (Mineral Spring Blue), fonts.css
  hooks/               useMotionBudget (full, lite or reduced motion)
```

## Before the public launch

- **Search engines.** `src/app/[lang]/layout.tsx` sets `robots: noindex`.
  Remove it when the site should be found.
- **Placeholders.** Search for `[PLACEHOLDER` and `[CONTACT EMAIL]`.
- **Translations.** Inner pages are English only (SR/RU visitors see a notice).
- **Hero film.** Set `heroVideo` in `src/content/home.ts`.
- **Photography** is AI-generated stand-in imagery from the Figma board.
