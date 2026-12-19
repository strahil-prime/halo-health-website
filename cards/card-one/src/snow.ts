// Lightweight canvas snow: a few dozen dots, two depth layers, capped DPR, paused when hidden.
export function startSnow(canvas: HTMLCanvasElement, reduced: boolean) {
  const ctx = canvas.getContext('2d')!;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = 0, h = 0;
  type F = { x: number; y: number; r: number; s: number; a: number; p: number; d: number };
  let flakes: F[] = [];
  const make = (initial: boolean): F => {
    const near = Math.random() < 0.25;
    return {
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      r: near ? 1.4 + Math.random() * 1.3 : 0.5 + Math.random() * 0.9,
      s: near ? 18 + Math.random() * 16 : 7 + Math.random() * 9,
      a: near ? 0.35 + Math.random() * 0.35 : 0.12 + Math.random() * 0.3,
      p: Math.random() * Math.PI * 2,
      d: 0.3 + Math.random() * 0.6,
    };
  };
  let lastW = -1;
  const resize = () => {
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(110, Math.max(36, (w * h) / 16000)));
    if (w !== lastW) flakes = Array.from({ length: n }, () => make(true)); // mobile URL-bar height changes keep the flakes
    lastW = w;
    if (reduced) draw(0);
  };
  const draw = (dt: number) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#E3E1E0';
    for (const f of flakes) {
      if (dt) {
        f.y += f.s * dt;
        f.p += f.d * dt;
        f.x += Math.sin(f.p) * 6 * dt;
        if (f.y > h + 6) Object.assign(f, make(false));
      }
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  let last = performance.now();
  const loop = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    draw(dt);
    requestAnimationFrame(loop);
  };
  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(resize, 120); });
  resize();
  if (!reduced) requestAnimationFrame(loop);
  return {
    setLayer(layer: 'main' | 'final') { canvas.classList.toggle('on-top', layer === 'final'); },
  };
}
