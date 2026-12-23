# CADIEUX card four · self-playing helix

Holiday card live at https://cadieux-card-four.vercel.app. Built from the client's comments on card three (2026-12-23).

- Vite + vanilla JS + Three.js (`src/film.js`). A pearly white DNA double helix tree, with white glitter, turns slowly in 3D; five glass
  ornaments (Nutrition, Movement, Sleep, Stress, Connection) show their photos. As each one comes round to the front it
  floats forward, holds about four seconds with its line, and settles back. Then light runs up the helix and the star
  (the CADIEUX circle, shown static, no reveal) glows. No clicking needed.
- Phones: the tree fills the space between the tallest headline and the buttons (`mobileBounds()` in `src/main.js`);
  "Save your seat" is a smaller centred pill, and an outlined Share pill slides in under it at the end.
- Optional: drag to spin the tree, tap an ornament to see it again, "Watch again" at the end.
- "Save your seat" is always on screen and opens the alpha teaser (`SITE_URL` in `src/main.js`). "Share This" appears at the end.
- Copy in EN (client, verbatim) / SR (Latin) / RU / BG (`src/i18n.js`; translations need a native check). `?lang=` first, then the saved choice, then the browser.
- Sound is off by default; when on, a slow low pad and a soft chime per ornament (`src/sound.js`, Web Audio, no files).
- Without WebGL the same story plays with an HTML photo window. Debug: `?state=finale` (used for `public/og.jpg`).

```
npm ci && npm run dev   # or npm run build
```
