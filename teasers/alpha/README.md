# CADIEUX teaser website · alpha (Direction 1, Noir Editorial)

Static one-page teaser built from Figma Concept IX (desktop 352:1847, mobile 357:1988, team comps 356:1952 / 359:2085, signup confirmed 359:2179).

- Stack: Vite + TypeScript, GSAP + ScrollTrigger, Lenis smooth scroll, self-hosted Jost + Instrument Serif.
- `npm install && npm run dev` · `npm run build` (type check + build to `dist/`).
- Copy: `index.html`; team bios generated from `team-bios.md` into `src/team.ts`.
- Images in `public/img/` (WebP, resized from the client's elite_selection and the framed team portraits).
- Waitlist: set `VITE_WAITLIST_ENDPOINT` (POST JSON `{ email, source }`) at build time to collect emails. Without it the form confirms locally only and nothing is sent.
- Vercel project `cadieux-teaser-website-alpha`, root directory `teasers/alpha`, framework Vite, output `dist`.
