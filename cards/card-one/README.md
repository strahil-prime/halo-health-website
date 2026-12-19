# CADIEUX season card · Direction 1 (Noir Editorial)

Standalone interactive holiday card, live at https://cadieux-card-one.vercel.app.
Separate from the marketing site: own Vercel project (`cadieux-card-one`, root directory `cards/card-one`).

- Stack: Vite + TypeScript, inline SVG (the helix tree is computed), GSAP for timelines, a small canvas for snow. No framework.
- `npm run dev` / `npm run build` / `npm run check`.
- Debug states: `?state=lit` (all six opened), `?state=final` (gift opened), `?state=og` (share image layout).
- Copy lives in `src/content.ts` (tips are drafts pending client and Medical Director approval). `SITE_URL` is the link behind "Explore the new website".
- `public/og.jpg` is the link preview image; regenerate it from `?state=og` at 1600x840, scaled to 1200x630.
