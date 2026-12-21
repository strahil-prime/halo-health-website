# CADIEUX teaser website · beta (Direction 2, Serenity)

Live: https://cadieux-teaser-website-beta.vercel.app · Figma file R3ePEU2Lu231DCFewXHvMr,
page "Concept IX": desktop 361:2133, mobile 363:2305, team hover 362:2398, mobile bio 365:2391,
signup confirmed 365:2421.

Standalone Vite page, no framework: GSAP (ScrollTrigger + SplitText) for the scroll
choreography, Lenis for smooth scrolling, a live SVG helix, WebP photos.

```bash
npm install
npm run dev      # local
npm run build    # dist/ (Vercel builds this; see the project settings)
```

- Copy: page text is in `index.html`; the seven reasons in `src/content.js`.
- Team: `src/team.js` is generated from the project's `team-bios.md`:
  `python3 scripts/bios-to-js.py <path>/team-bios.md`. Portraits in `public/img/team-*.webp`
  (members without a photo use `team-portrait-placeholder-640.webp`).
- Signup: front-end only. Nothing is sent or stored (the marketing repo holds no PII).
  Plug a mailing service into the submit handler in `src/main.js` when one is chosen.
- Privacy: `/privacy/` and `/imprint/` (source `privacy/index.html`, `imprint/index.html`) hold
  DRAFT placeholder legal text, marked on the page; final wording comes from CADIEUX's counsel.
  The site sets no cookies and no browser storage (the intro is skipped only when arriving from
  another page of this site, via `document.referrer`), so it needs no cookie banner. Keep it that
  way: any analytics must be cookieless and added to the privacy notice.
- `prefers-reduced-motion` turns off smooth scroll, parallax and reveals.

## Logo motion

`src/cadieux-mark.ts` is the shared CADIEUX "Potential" animation, copied unchanged from
the alpha teaser (spec: project file `brand/logo-animation/README.md`). Do not fork it here:
update the shared copy and re-copy, so the teasers and the platform stay identical.

## Languages (EN / SR Latin / RU)

`src/i18n.js` picks the language from `?lang=sr|ru`, else the browser language; nothing is
stored. Marked elements (`data-i18n`, `data-i18n-attr`) are swapped before any animation splits
text. Shared copy (hero, signup, consent, footer, seven reasons, team) is
`src/i18n/shared-copy.json`, a copy of the project file
`marketing-site/teaser-i18n/shared-copy.json` that both teasers use; beta-only copy is in
`src/i18n/beta.js`. Russian falls back to Cormorant Garamond and Manrope for Cyrillic.
Legal pages translate their chrome only; the body stays English until a reviewed translation exists.
