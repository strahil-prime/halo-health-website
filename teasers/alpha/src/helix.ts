// Healthspan helix: two strands that cross and widen over a life, with fine hatching between
// them, a brass "Today" marker and an age axis. Drawn on scroll; breathes gently while visible;
// on desktop the hatching brightens around the pointer.

import { t as tr } from './i18n';

const NS = 'http://www.w3.org/2000/svg';
const W = 680;
const H = 560;
const CY = 210;
const X0 = 36;
const X1 = 656;
const TODAY = 322;
const AXIS = 520;
// lobes: [start, end, amplitude]; the sign alternates so the strands cross at every node
const LOBES: [number, number, number][] = [[-20, 226, 48], [226, 432, 112], [432, 642, 186], [642, 820, 150]];
const STEP = 5.2;

const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}) => {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  return n;
};

function offset(x: number, t: number) {
  for (let i = 0; i < LOBES.length; i++) {
    const [a, b, m] = LOBES[i]!;
    if (x >= a && x <= b) {
      const s = i % 2 === 0 ? -1 : 1;
      const breathe = 1 + 0.05 * Math.sin(t * 0.9 + x * 0.012);
      return s * m * breathe * Math.sin((Math.PI * (x - a)) / (b - a));
    }
  }
  return 0;
}

export function buildHelix(host: HTMLElement, reduced: boolean) {
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' });

  // Strands and hatching are drawn on a canvas under the SVG: redrawing ~120
  // lines there costs a fraction of rewriting as many SVG attributes per frame.
  const canvas = document.createElement('canvas');
  canvas.className = 'helix-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const ctx = canvas.getContext('2d')!;
  const xs: number[] = [];
  for (let x = X0 + 2; x < X1; x += STEP) xs.push(x);
  let scale = 1;
  const resize = () => {
    const w = host.clientWidth || W;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    scale = w / W;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(w * (H / W) * dpr);
    ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
  };

  const todayG = el('g', { class: 'today' });
  const label = el('text', { x: TODAY, y: 52, 'text-anchor': 'middle' });
  label.textContent = tr('helix.today', 'Today');
  const tLine = el('line', { class: 'today-line', x1: TODAY, x2: TODAY, y1: 66, y2: CY + 150 });
  const tStem = el('line', { class: 'today-stem', x1: TODAY, x2: TODAY, y1: CY + 160, y2: AXIS });
  const d1 = el('circle', { class: 'dot', cx: TODAY, cy: 0, r: 3 });
  const d2 = el('circle', { class: 'dot', cx: TODAY, cy: 0, r: 3 });
  todayG.append(label, tLine, tStem, d1, d2);

  const axis = el('line', { class: 'axis', x1: 0, x2: W, y1: AXIS, y2: AXIS });
  const age = el('text', { x: 0, y: AXIS + 28 });
  age.textContent = tr('helix.age', 'Age');
  const hs = el('text', { x: W, y: AXIS + 28, 'text-anchor': 'end', class: 'hl' });
  hs.textContent = tr('helix.span', 'Healthspan →');
  const probe = el('line', { class: 'probe', x1: 0, x2: 0, y1: 20, y2: AXIS });

  svg.append(axis, age, hs, todayG, probe);
  host.append(canvas, svg);
  resize();
  new ResizeObserver(() => { resize(); draw(); }).observe(host);

  let t = 0;
  let prog = reduced ? 1 : 0;
  let pointerX = -999;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, prog * (W + 10), H);
    ctx.clip();
    // hatching
    ctx.lineWidth = 0.7;
    ctx.strokeStyle = 'rgba(255,255,255,0.24)';
    ctx.beginPath();
    const lit: [number, number, number][] = [];
    for (const x of xs) {
      const o = offset(x, t);
      const d = Math.abs(x - pointerX);
      if (d < 70) { lit.push([x, o, 0.85 - (d / 70) * 0.6]); continue; }
      ctx.moveTo(x, CY - o);
      ctx.lineTo(x, CY + o);
    }
    ctx.stroke();
    for (const [x, o, al] of lit) {
      ctx.strokeStyle = `rgba(186,160,132,${al.toFixed(2)})`;
      ctx.beginPath(); ctx.moveTo(x, CY - o); ctx.lineTo(x, CY + o); ctx.stroke();
    }
    // strands and end caps
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = 'rgba(255,255,255,0.82)';
    ctx.beginPath();
    for (let x = X0; x <= X1; x += 2) { const o = offset(x, t); if (x === X0) ctx.moveTo(x, CY - o); else ctx.lineTo(x, CY - o); }
    for (let x = X0; x <= X1; x += 2) { const o = offset(x, t); if (x === X0) ctx.moveTo(x, CY + o); else ctx.lineTo(x, CY + o); }
    const o0 = offset(X0, t);
    const o1 = offset(X1, t);
    ctx.moveTo(X0, CY - o0); ctx.lineTo(X0, CY + o0);
    ctx.moveTo(X1, CY - o1); ctx.lineTo(X1, CY + o1);
    ctx.stroke();
    ctx.restore();
    const ot = offset(TODAY, t);
    d1.setAttribute('cy', (CY - ot).toFixed(2));
    d2.setAttribute('cy', (CY + ot).toFixed(2));
  }

  function applyProgress() {
    draw();
    const todayOn = Math.min(1, Math.max(0, (prog * W - TODAY + 30) / 60));
    todayG.style.opacity = String(todayOn);
    todayG.style.transform = `translateY(${(1 - todayOn) * 10}px)`;
    axis.style.transformOrigin = '0 0';
    axis.style.transform = `scaleX(${Math.min(1, prog * 1.15)})`;
  }

  draw();
  applyProgress();

  let raf = 0;
  let running = false;
  let last = 0;
  const tick = (now: number) => {
    // The breathing is slow: 30 frames a second is plenty.
    if (now - last > 32) { last = now; t = now / 1000; draw(); }
    if (running) raf = requestAnimationFrame(tick);
  };

  // pointer probe (desktop)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    svg.addEventListener('pointermove', (e) => {
      const r = svg.getBoundingClientRect();
      pointerX = ((e.clientX - r.left) / r.width) * W;
      probe.setAttribute('x1', String(pointerX));
      probe.setAttribute('x2', String(pointerX));
      host.classList.add('is-probing');
      if (!running) draw();
    });
    svg.addEventListener('pointerleave', () => {
      pointerX = -999;
      host.classList.remove('is-probing');
      if (!running) draw();
    });
  }

  return {
    progress(p: number) { prog = p; applyProgress(); },
    show() { prog = 1; applyProgress(); },
    live(on: boolean) {
      if (reduced) return;
      if (on && !running) { running = true; raf = requestAnimationFrame(tick); }
      if (!on && running) { running = false; cancelAnimationFrame(raf); }
    },
  };
}
