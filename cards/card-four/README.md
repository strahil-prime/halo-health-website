# CADIEUX card four · self-playing helix

Holiday card live at https://cadieux-card-four.vercel.app. Built from the client's comments on card three (2026-12-23).

- Vite + vanilla JS + Three.js (`src/film.js`). A DNA double helix tree of light turns slowly in 3D; five glass ornaments
  (Nutrition, Movement, Sleep, Stress, Connection) wear the CADIEUX circle while closed. As each one comes round to the
  front it floats forward, clears to its photo, holds about four seconds, and settles back. Then light runs up the helix
  and the star closes the C into an O (same completion arc as the teaser sites). No clicking needed.
- Optional: drag to spin the tree, tap an ornament to see it again, "Watch again" at the end.
- "Save your seat" is always on screen and opens the alpha teaser (`SITE_URL` in `src/main.js`). "Share This" appears at the end.
- Copy in EN (client, verbatim) / SR (Latin) / RU / BG (`src/i18n.js`; translations need a native check). `?lang=` first, then the saved choice, then the browser.
- Sound is off by default; when on, a slow low pad and a soft chime per ornament (`src/sound.js`, Web Audio, no files).
- Without WebGL the same story plays with an HTML photo window. Debug: `?state=finale` (used for `public/og.jpg`).

```
npm ci && npm run dev   # or npm run build
```
