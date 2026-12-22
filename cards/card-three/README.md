# CADIEUX card three · Direction 3 · Helix (minimal)

Holiday card live at https://cadieux-card-three.vercel.app. Figma: page "Greeting Card", section "Holiday Card · Direction 3 · Helix".

- Vite + vanilla JS. The DNA helix tree is drawn on a canvas (two strands, ten base pairs per turn, a slow sway on its axis); the ornaments are HTML seated on three brass base pairs (3-2-1).
- Minimal copy, one line per screen, in EN / SR (Latin) / RU / BG (`src/i18n.js`, `MINIMAL`). Language: `?lang=`, then the saved choice, then the browser.
- "Visit Cadieux" opens the alpha teaser (`SITE_URL` in `src/main.js`). "Share This" uses the native share sheet, else a panel.

```
npm ci && npm run dev   # or npm run build
```
