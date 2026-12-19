# CADIEUX season card · Direction 2 (Serenity)

Live: https://cadieux-card-two.vercel.app · Figma: page "🎆 Greeting Card", section 336:2.

Standalone Vite page (no framework): SVG garland, HTML ornaments (CSS transforms, composited),
one canvas for snow, lights and sparks, `motion/mini` for the ornament flight, Web Audio chimes.
About 13 KB of gzipped JS; photos are WebP.

```bash
npm install
npm run dev      # local
npm run build    # dist/ (Vercel runs this, root directory cards/card-two)
```

Copy: tips live in `src/main.js` (`ORN`). The website link is `SITE_URL` in the same file.
Share: native share sheet where available, otherwise the panel in `src/share.js`.
