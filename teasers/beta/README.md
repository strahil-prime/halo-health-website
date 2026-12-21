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
- `prefers-reduced-motion` turns off smooth scroll, parallax and reveals.
