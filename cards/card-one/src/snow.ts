// Composited snow: each depth layer is painted ONCE into a small tile (a repeating background)
// and then moved with a transform animation. The browser's compositor does the falling, so the
// main thread does no per-frame drawing at all.
type Layer = { r: [number, number]; a: [number, number]; speed: number; sway: number; swayDur: number; share: number };

const LAYERS: Layer[] = [
  { r: [0.5, 1.0], a: [0.12, 0.32], speed: 9, sway: 5, swayDur: 9, share: 0.5 },   // far
  { r: [0.8, 1.4], a: [0.2, 0.42], speed: 15, sway: 7, swayDur: 7, share: 0.3 },   // mid
  { r: [1.4, 2.7], a: [0.35, 0.7], speed: 26, sway: 10, swayDur: 5.5, share: 0.2 }, // near
];

export function startSnow(host: HTMLElement, reduced: boolean) {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5); // soft dots: 1.5x is visually identical to 2x
  let lastW = -1, lastH = 0;

  const build = () => {
    const w = window.innerWidth, h = window.innerHeight;
    // Mobile URL-bar show/hide only changes the height a little: keep the layers then.
    if (w === lastW && Math.abs(h - lastH) < 160) return;
    lastW = w; lastH = h;
    host.textContent = '';
    const total = Math.round(Math.min(110, Math.max(36, (w * h) / 16000)));
    // One tile per layer, a bit shorter than the screen, repeated as a background; the layer is
    // the screen plus one tile tall and slides down by exactly one tile, so the loop is seamless.
    const T = Math.max(360, Math.round(h * 0.7));
    LAYERS.forEach((L, li) => {
      const scale = li === 2 ? dpr : 1; // far/mid dots are tiny and soft: 1x is enough
      const cv = document.createElement('canvas');
      cv.width = Math.round(w * scale); cv.height = Math.round(T * scale);
      const ctx = cv.getContext('2d')!;
      ctx.scale(scale, scale);
      ctx.fillStyle = '#E3E1E0';
      const n = Math.round(total * L.share * (T / h));
      for (let i = 0; i < n; i++) {
        const x = Math.random() * w, y = Math.random() * T;
        const r = L.r[0] + Math.random() * (L.r[1] - L.r[0]);
        ctx.globalAlpha = L.a[0] + Math.random() * (L.a[1] - L.a[0]);
        for (const dy of [-T, 0, T]) for (const dx of [-w, 0, w]) { // wrap edges so nothing is cut
          const X = x + dx, Y = y + dy;
          if (X < -4 || X > w + 4 || Y < -4 || Y > T + 4) continue;
          ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
        }
      }
      const sway = document.createElement('div');
      sway.className = 'snow-sway';
      const fall = document.createElement('div');
      fall.className = 'snow-fall';
      fall.style.cssText = `top:${-T}px;height:${h + T + 40}px;background-size:${w}px ${T}px`;
      cv.toBlob((blob) => { if (blob) fall.style.backgroundImage = `url(${URL.createObjectURL(blob)})`; });
      if (!reduced) {
        fall.animate([{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(0,${T}px,0)` }],
          { duration: (T / L.speed) * 1000, iterations: Infinity, delay: -Math.random() * 20000 });
        sway.animate([{ transform: `translate3d(${-L.sway}px,0,0)` }, { transform: `translate3d(${L.sway}px,0,0)` }],
          { duration: L.swayDur * 1000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out', delay: -Math.random() * 5000 });
      }
      sway.appendChild(fall);
      host.appendChild(sway);
    });
  };

  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(build, 150); });
  build();
  return {
    setLayer(layer: 'main' | 'final') { host.classList.toggle('on-top', layer === 'final'); },
  };
}
