/**
 * Teaser alpha only: the "completion" moment of the intro.
 * When the dotted gap is filled, a blue light closes the C into a full O and
 * blasts out as rays, a shockwave, sparks and a soft bloom. Canvas, additive
 * blending, ~1.4 s. Geometry follows MARK in cadieux-mark.ts.
 */
const R_UNITS = 171.25;
const STROKE_UNITS = 14.47;
const VIEW_UNITS = R_UNITS * 2 + STROKE_UNITS * 2;
const GAP_HALF = (50 * Math.PI) / 180;

interface Ray { a: number; len: number; w: number; delay: number; alpha: number; }
interface Spark { a: number; v: number; size: number; delay: number; }

const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function blastCompletion(host: HTMLElement, mark: SVGSVGElement, { speed = 1 } = {}): Promise<void> {
  const canvas = document.createElement('canvas');
  canvas.className = 'intro-blast';
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return Promise.resolve();

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const hostBox = host.getBoundingClientRect();
  const W = hostBox.width;
  const H = hostBox.height;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const box = mark.getBoundingClientRect();
  const k = box.width / VIEW_UNITS;
  const cx = box.left - hostBox.left + box.width / 2;
  const cy = box.top - hostBox.top + box.height / 2;
  const R = R_UNITS * k;
  const sw = STROKE_UNITS * k;
  const reach = Math.hypot(W, H) * 0.62;
  const small = Math.min(W, H) < 600;

  // Rays: most leave through the gap, the rest all around the O.
  const rays: Ray[] = [];
  const nRays = small ? 54 : 78;
  for (let i = 0; i < nRays; i++) {
    const inGap = i < nRays * 0.62;
    const a = inGap ? rand(-GAP_HALF * 1.25, GAP_HALF * 1.25) : rand(0, Math.PI * 2);
    rays.push({
      a,
      len: reach * (inGap ? rand(0.45, 1) : rand(0.2, 0.55)),
      w: inGap ? rand(1.2, 4.2) : rand(0.6, 2),
      delay: rand(0, 0.16),
      alpha: inGap ? rand(0.5, 1) : rand(0.25, 0.6),
    });
  }
  const sparks: Spark[] = Array.from({ length: small ? 36 : 56 }, () => ({
    a: rand(-GAP_HALF * 1.4, GAP_HALF * 1.4),
    v: reach * rand(0.18, 0.6),
    size: rand(0.6, 1.8),
    delay: rand(0, 0.2),
  }));

  const DUR = 1.5 / Math.max(1, speed * 0.75);
  const gapMid = { x: cx + R, y: cy };

  // Light colours from the client palette: Mist white at the hot core, a light
  // tint of Dusk navy, Dusk navy itself and Slate navy for the outer glow.
  // Additive blending lets the navies stack up into a cool blue light.
  const CORE = '227,225,224'; // Mist white #E3E1E0
  const ICE = '137,149,192'; // Dusk navy #393E50 at 2.4x brightness (same hue)
  const BLUE = '91,99,128'; // Dusk navy #393E50 at 1.6x brightness
  const DEEP = '44,53,65'; // Slate navy #2C3541

  function frame(tSec: number) {
    const u = tSec / DUR; // 0..1
    ctx!.clearRect(0, 0, W, H);
    ctx!.globalCompositeOperation = 'lighter';

    // 1. Ignite: blue light runs over the dotted gap, bottom to top (0 to 0.2).
    const ignite = easeInOut(clamp(u / 0.2));
    const glowFade = 1 - clamp((u - 0.35) / 0.55);
    if (ignite > 0 && glowFade > 0) {
      const a0 = GAP_HALF;
      const a1 = GAP_HALF - ignite * GAP_HALF * 2;
      const passes: [number, number, string][] = [
        [sw * 5.5, 0.08, DEEP],
        [sw * 2.6, 0.22, BLUE],
        [sw * 1.1, 0.8, ICE],
        [sw * 0.45, 0.6, CORE],
      ];
      for (const [w, al, col] of passes) {
        ctx!.beginPath();
        ctx!.arc(cx, cy, R, a0, a1, true);
        ctx!.strokeStyle = `rgba(${col},${al * glowFade})`;
        ctx!.lineWidth = w;
        ctx!.lineCap = 'round';
        ctx!.stroke();
      }
    }

    // 2. The full O: the whole ring flares blue at the moment of completion.
    const ring = clamp((u - 0.16) / 0.1) * (1 - clamp((u - 0.3) / 0.5));
    if (ring > 0) {
      for (const [w, al, col] of [[sw * 4, 0.1, BLUE], [sw * 1.6, 0.5, ICE], [sw * 0.5, 0.35, CORE]] as [number, number, string][]) {
        ctx!.beginPath();
        ctx!.arc(cx, cy, R, 0, Math.PI * 2);
        ctx!.strokeStyle = `rgba(${col},${al * ring})`;
        ctx!.lineWidth = w;
        ctx!.stroke();
      }
    }

    // 3. Bloom: a big soft blue light from the gap, and a faint wash over the page.
    const bloom = clamp((u - 0.15) / 0.08) * (1 - easeOut(clamp((u - 0.22) / 0.7)));
    if (bloom > 0) {
      const br = R * (1.6 + 3.2 * easeOut(clamp((u - 0.15) / 0.5)));
      const g = ctx!.createRadialGradient(gapMid.x, gapMid.y, 0, gapMid.x, gapMid.y, br);
      g.addColorStop(0, `rgba(${CORE},${0.35 * bloom})`);
      g.addColorStop(0.12, `rgba(${ICE},${0.55 * bloom})`);
      g.addColorStop(0.45, `rgba(${BLUE},${0.3 * bloom})`);
      g.addColorStop(1, `rgba(${DEEP},0)`);
      ctx!.fillStyle = g;
      ctx!.fillRect(0, 0, W, H);
      const wash = ctx!.createRadialGradient(cx, cy, R, cx, cy, reach * 1.2);
      wash.addColorStop(0, `rgba(${BLUE},${0.28 * bloom})`);
      wash.addColorStop(1, `rgba(${DEEP},0)`);
      ctx!.fillStyle = wash;
      ctx!.fillRect(0, 0, W, H);
    }

    // 4. Rays blast out of the ring.
    for (const r of rays) {
      const p = clamp((u - 0.18 - r.delay) / 0.55);
      if (p <= 0) continue;
      const fade = 1 - clamp((u - 0.4 - r.delay) / 0.55);
      if (fade <= 0) continue;
      const head = R + r.len * easeOut(p);
      const tail = R + r.len * easeOut(clamp(p - 0.25)) * 0.85;
      const cos = Math.cos(r.a), sin = Math.sin(r.a);
      const x0 = cx + cos * tail, y0 = cy + sin * tail;
      const x1 = cx + cos * head, y1 = cy + sin * head;
      const g = ctx!.createLinearGradient(x0, y0, x1, y1);
      const al = r.alpha * fade;
      g.addColorStop(0, `rgba(${CORE},${al * 0.35})`);
      g.addColorStop(0.12, `rgba(${ICE},${al})`);
      g.addColorStop(0.5, `rgba(${BLUE},${al * 0.6})`);
      g.addColorStop(1, `rgba(${BLUE},0)`);
      // Tapered blade: wide at the ring, a point at the head.
      const nx = -sin, ny = cos;
      const w = r.w * (1 + 0.6 * (1 - p));
      ctx!.beginPath();
      ctx!.moveTo(x0 + nx * w, y0 + ny * w);
      ctx!.lineTo(x1, y1);
      ctx!.lineTo(x0 - nx * w, y0 - ny * w);
      ctx!.closePath();
      ctx!.fillStyle = g;
      ctx!.fill();
    }

    // 5. Shockwave ring.
    const sp = clamp((u - 0.2) / 0.6);
    if (sp > 0 && sp < 1) {
      const rr = R * (1 + 5 * easeOut(sp));
      ctx!.beginPath();
      ctx!.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx!.strokeStyle = `rgba(${ICE},${0.55 * (1 - sp)})`;
      ctx!.lineWidth = Math.max(0.5, sw * 0.9 * (1 - sp));
      ctx!.stroke();
      ctx!.beginPath();
      ctx!.arc(cx, cy, rr * 0.92, 0, Math.PI * 2);
      ctx!.strokeStyle = `rgba(${BLUE},${0.2 * (1 - sp)})`;
      ctx!.lineWidth = sw * 3 * (1 - sp);
      ctx!.stroke();
    }

    // 6. Sparks from the gap.
    for (const s of sparks) {
      const p = clamp((u - 0.2 - s.delay) / 0.75);
      if (p <= 0 || p >= 1) continue;
      const d = R + s.v * easeOut(p);
      const x = cx + Math.cos(s.a) * d, y = cy + Math.sin(s.a) * d;
      ctx!.beginPath();
      ctx!.arc(x, y, s.size * (1 - p * 0.5), 0, Math.PI * 2);
      ctx!.fillStyle = `rgba(${p < 0.3 ? CORE : ICE},${1 - p})`;
      ctx!.fill();
    }
  }

  // The mark itself takes the hit: a small push and settle.
  mark.animate(
    [{ transform: 'scale(1)' }, { transform: 'scale(1.06)', offset: 0.18 }, { transform: 'scale(0.995)', offset: 0.55 }, { transform: 'scale(1)' }],
    { duration: 900 / Math.max(1, speed * 0.75), delay: 200 / Math.max(1, speed * 0.75), easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  );

  return new Promise((resolve) => {
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const t = (now - start) / 1000;
      if (t >= DUR) {
        canvas.remove();
        resolve();
        return;
      }
      frame(t);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
