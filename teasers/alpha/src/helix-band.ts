// Healthspan helix band: a wide double helix that runs edge to edge, turning slowly while it is
// on screen, with a brass dot riding the front strand as you scroll. It wipes in from the left,
// and on desktop the strands swell gently around the pointer.
//
// Performance: turning the helix is the same as sliding it sideways by its own period, so the
// strands are drawn once on a strip one period wider than the band and the strip is moved with a
// compositor transform. Only while the pointer is over the band (the swell) is it redrawn.

const W = 1482;
const H = 468;
const C = 234;
const A = 185.25;
const P = 415;
const STEP = P / 14;
const SW = W + P; // strip width in band units

export function buildHelixBand(host: HTMLElement, reduced: boolean, finePointer: boolean) {
  const box = document.createElement('div');
  box.className = 'hband-box';
  box.innerHTML = '<canvas class="hband-canvas" aria-hidden="true"></canvas><span class="hband-dot" aria-hidden="true"></span><span class="hband-edge" aria-hidden="true"></span><span class="hband-cover" aria-hidden="true"></span>';
  host.prepend(box);
  const canvas = box.querySelector('canvas')!;
  const dot = box.querySelector<HTMLElement>('.hband-dot')!;
  const cover = box.querySelector<HTMLElement>('.hband-cover')!;
  const ctx = canvas.getContext('2d')!;

  let phase = 1.15;
  let base = 1.15;
  let drift = 0;
  let mouseX = -9999;
  let swell = 0;
  let progress = 0.55;
  let live = false; // strip redrawn with the real phase (pointer over the band)
  let active = false;
  let raf = 0;
  let last = 0;
  let busyUntil = 0;
  let s = 1; // css px per band unit

  const amp = (x: number) => A * (1 + 0.1 * swell * Math.exp(-(((x - mouseX) / 170) ** 2)));

  function paint(ph: number) {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const k = s * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.beginPath();
    for (let x = 0; x <= SW; x += STEP) {
      const y = Math.sin((2 * Math.PI * x) / P + ph) * amp(x);
      ctx.moveTo(x, C - y);
      ctx.lineTo(x, C + y);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1.17;
    ctx.stroke();
    const strand = (sign: number, alpha: number, width: number) => {
      ctx.beginPath();
      for (let x = 0; x <= SW; x += 6) {
        const y = C - sign * amp(x) * Math.sin((2 * Math.PI * x) / P + ph);
        if (x) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
      }
      ctx.strokeStyle = `rgba(227,225,224,${alpha})`;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    strand(-1, 0.36, 1.6);
    strand(1, 0.78, 2);
  }

  function size() {
    const r = box.getBoundingClientRect();
    if (!r.width) return;
    s = r.width / W;
    const dpr = Math.min(2, devicePixelRatio || 1);
    canvas.style.width = `${SW * s}px`;
    canvas.width = Math.round(SW * s * dpr);
    canvas.height = Math.round(H * s * dpr);
    paint(live ? phase : 0);
    place();
  }

  // Move the strip and the dot for the current phase.
  function place() {
    const tx = live ? 0 : -((((phase / (2 * Math.PI)) % 1) + 1) % 1) * P;
    canvas.style.transform = `translate3d(${(tx * s).toFixed(2)}px,0,0)`;
    const dx = 120 + progress * (W - 240);
    const dy = C - amp(dx) * Math.sin((2 * Math.PI * dx) / P + phase);
    dot.style.transform = `translate3d(${(dx * s).toFixed(2)}px,${(dy * s).toFixed(2)}px,0)`;
  }

  function loop(now: number) {
    raf = 0;
    if (!active) return;
    const busy = live || now < busyUntil;
    // Full rate while something moves; ~30 fps while the helix only drifts.
    if (busy || now - last > 32) {
      const dt = Math.min(64, now - (last || now));
      last = now;
      drift -= dt * 0.00032;
      phase = base + drift;
      if (live) {
        swell += ((mouseX > -999 ? 1 : 0) - swell) * Math.min(1, dt * 0.004);
        if (mouseX < -999 && swell < 0.01) { swell = 0; live = false; paint(0); }
        else paint(phase);
      }
      place();
    }
    raf = requestAnimationFrame(loop);
  }

  new ResizeObserver(size).observe(box);
  if (reduced) box.classList.add('is-in');

  if (finePointer && !reduced) {
    host.addEventListener('pointermove', (e) => {
      const r = box.getBoundingClientRect();
      mouseX = ((e.clientX - r.left) / r.width) * W;
      live = true;
    });
    host.addEventListener('pointerleave', () => { mouseX = -9999; });
  }

  return {
    live(on: boolean) {
      active = on;
      host.classList.toggle('is-offscreen', !on);
      if (reduced) return;
      if (on && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    },
    scroll(p: number) {
      progress = 0.15 + p * 0.7;
      base = 1.15 - p * 4.2;
      phase = base + drift;
      busyUntil = performance.now() + 300;
      if (reduced) place();
    },
    // Wipe the band in from the left, then bring in the dot.
    reveal(instant = false) {
      if (instant) { box.classList.add('is-in'); cover.style.transform = 'translate3d(105%,0,0)'; return; }
      cover.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(105%,0,0)' }], { duration: 2600, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'forwards' });
      setTimeout(() => box.classList.add('is-in'), 1600);
    },
  };
}
