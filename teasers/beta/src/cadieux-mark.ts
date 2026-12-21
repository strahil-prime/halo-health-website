/**
 * CADIEUX logo + "Potential" animation. Self-contained, no dependencies (Web Animations API).
 * Shared by the teaser websites and the platform so the logo motion is identical everywhere.
 *
 * Geometry comes from the final logo in Figma (section 434:42099, horizontal lockup 434:42142):
 * the mark is a circle of radius R. A solid arc covers 260° (the C), and nine dots fill the
 * remaining 100° gap on the right (the O it can become).
 *
 * Concept: the C is an incomplete O; the O is the full potential a person can reach.
 * Motion "Potential" (total ≈ 2.4 s):
 *   1. Draw   0.00–1.10 s  the C draws from its top tip, anticlockwise over the top, to its bottom tip.
 *   2. Reach  0.85–1.55 s  the nine dots appear one after another, carrying the same direction
 *                          from the bottom tip up to the top tip, so the circle is completed in dots.
 *   3. Whole  1.45–2.30 s  a brass hairline closes the full O for a moment, then fades back,
 *                          leaving the dotted promise. The mark settles with a tiny scale (0.97 → 1).
 *   4. Word   0.55–1.60 s  (lockup only) the letters rise 18% and fade in, 45 ms apart.
 * Idle loop (preloaders): the dots light up in sequence, bottom to top, every 1.6 s ("breathing potential").
 * Hover: one light pass over the dots and the hairline O (0.9 s).
 * prefers-reduced-motion: everything is shown at rest, no motion.
 */

const NS = 'http://www.w3.org/2000/svg';

// --- Geometry (Figma units, symbol frame space) ---
export const MARK = {
  R: 171.25,
  CX: 171.25,
  CY: 171.25,
  stroke: 14.47,
  dotR: 2.91,
  gapDeg: 100, // the dotted part, centred on 0° (3 o'clock)
  dots: 9,
} as const;

// Wordmark letters (stroke paths, logotype frame space; stroke 8.78)
const WORD: [number, number, string][] = [
  [0, 10.18, 'M145.7 31.3C135.25 17.93 120.89 8.16 104.62 3.35C88.35-1.46 70.99-1.08 54.95 4.45C38.91 9.97 24.99 20.37 15.14 34.18C5.29 47.99 0 64.53 0 81.5C0 98.46 5.29 115.01 15.14 128.82C24.99 142.63 38.91 153.03 54.95 158.55C70.99 164.08 88.35 164.46 104.62 159.65C120.89 154.84 135.25 145.07 145.7 131.7'],
  [197.38, 18.66, 'M0 162.32L80.31 0L157.79 162.32M28.68 102.36L130.71 102.36'],
  [414, 10.18, 'M0 0L55.42 0C77.03 0 97.76 8.59 113.05 23.87C128.33 39.15 136.92 59.88 136.92 81.5C136.92 103.11 128.33 123.84 113.05 139.13C97.76 154.41 77.03 163 55.42 163L0 163L0 0Z'],
  [629.28, 0, 'M0 0L0 182.68'],
  [721.23, 10.18, 'M91.28 0L0 0L0 163L91.28 163M0 81.5L78.24 81.5'],
  [877.31, 1.13, 'M0 0L0 106.85C0 124.14 6.87 140.72 19.1 152.95C31.32 165.18 47.91 172.05 65.2 172.05C82.49 172.05 99.08 165.18 111.3 152.95C123.53 140.72 130.4 124.14 130.4 106.85L130.4 0'],
  [1066.65, 6.79, 'M0 0L145.35 171.93M145.35 0L0 171.93'],
];
const WORD_STROKE = 8.78;
// Horizontal lockup offsets (Figma 434:42142): symbol at (5.62, 40.25), logotype at (478, 116)
const LOCKUP = { sym: [5.62, 40.25], word: [478, 116], viewBox: '-4 30 1702 364' };

const rad = (d: number) => (d * Math.PI) / 180;
const pt = (deg: number, r: number = MARK.R): [number, number] => [MARK.CX + r * Math.cos(rad(deg)), MARK.CY + r * Math.sin(rad(deg))];

/** Path of the C: from the top tip (-50°) anticlockwise to the bottom tip (+50°). */
function arcPath() {
  const half = MARK.gapDeg / 2;
  const [x0, y0] = pt(-half);
  const [x1, y1] = pt(half);
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${MARK.R} ${MARK.R} 0 1 0 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
}
/** Dot centres from the bottom tip to the top tip (the order they appear in). */
function dotPoints() {
  const half = MARK.gapDeg / 2;
  const step = MARK.gapDeg / (MARK.dots + 1);
  return Array.from({ length: MARK.dots }, (_, i) => pt(half - step * (i + 1)));
}

function symbolGroup(dotFill = 'currentColor') {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', 'cx-sym');
  const hair = document.createElementNS(NS, 'circle');
  hair.setAttribute('class', 'cx-whole');
  hair.setAttribute('cx', String(MARK.CX));
  hair.setAttribute('cy', String(MARK.CY));
  hair.setAttribute('r', String(MARK.R));
  hair.setAttribute('fill', 'none');
  hair.setAttribute('stroke', 'var(--cx-mark-accent, #BAA084)');
  hair.setAttribute('stroke-width', String(MARK.stroke * 0.3));
  hair.setAttribute('opacity', '0');
  const arc = document.createElementNS(NS, 'path');
  arc.setAttribute('class', 'cx-arc');
  arc.setAttribute('d', arcPath());
  arc.setAttribute('fill', 'none');
  arc.setAttribute('stroke', 'currentColor');
  arc.setAttribute('stroke-width', String(MARK.stroke));
  const dots = document.createElementNS(NS, 'g');
  dots.setAttribute('class', 'cx-dots');
  for (const [x, y] of dotPoints()) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute("cx", x.toFixed(2));
    c.setAttribute("cy", y.toFixed(2));
    c.setAttribute('r', String(MARK.dotR));
    c.setAttribute('fill', dotFill);
    c.style.transformBox = 'fill-box';
    c.style.transformOrigin = 'center';
    dots.append(c);
  }
  g.append(hair, arc, dots);
  return g;
}

export interface LogoOpts { label?: string; className?: string; }

/** The mark alone (the C and its dots). */
export function markSVG({ label = 'CADIEUX', className = '' }: LogoOpts = {}) {
  const svg = document.createElementNS(NS, 'svg');
  const pad = MARK.stroke;
  svg.setAttribute('viewBox', `${-pad} ${-pad} ${MARK.R * 2 + pad * 2} ${MARK.R * 2 + pad * 2}`);
  svg.setAttribute('class', `cx-mark ${className}`.trim());
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);
  svg.style.overflow = 'visible';
  svg.append(symbolGroup());
  return svg;
}

/** Horizontal lockup: mark + CADIEUX logotype. */
export function logoSVG({ label = 'CADIEUX', className = '' }: LogoOpts = {}) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', LOCKUP.viewBox);
  svg.setAttribute('class', `cx-logo ${className}`.trim());
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', label);
  svg.style.overflow = 'visible';
  // Positions live on wrapper groups: animated elements must not carry an SVG transform
  // attribute, because a CSS/WAAPI transform replaces it.
  const symWrap = document.createElementNS(NS, 'g');
  symWrap.setAttribute('transform', `translate(${LOCKUP.sym[0]} ${LOCKUP.sym[1]})`);
  symWrap.append(symbolGroup());
  const word = document.createElementNS(NS, 'g');
  word.setAttribute('class', 'cx-word');
  word.setAttribute('transform', `translate(${LOCKUP.word[0]} ${LOCKUP.word[1]})`);
  word.setAttribute('fill', 'none');
  word.setAttribute('stroke', 'currentColor');
  word.setAttribute('stroke-width', String(WORD_STROKE));
  for (const [x, y, d] of WORD) {
    const at = document.createElementNS(NS, 'g');
    at.setAttribute('transform', `translate(${x} ${y})`);
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    at.append(p);
    word.append(at);
  }
  svg.append(symWrap, word);
  return svg;
}

/** Static SVG markup string of the lockup or mark (for favicons, server HTML, OG images). */
export function logoMarkup(kind: 'logo' | 'mark' = 'logo', color = 'currentColor') {
  const el = kind === 'logo' ? logoSVG() : markSVG();
  el.setAttribute('xmlns', NS);
  el.style.color = color;
  return el.outerHTML;
}

const reducedMotion = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE_DRAW = 'cubic-bezier(0.65, 0, 0.35, 1)';
const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

function parts(svg: SVGSVGElement) {
  return {
    arc: svg.querySelector<SVGPathElement>('.cx-arc')!,
    dots: [...svg.querySelectorAll<SVGCircleElement>('.cx-dots circle')],
    whole: svg.querySelector<SVGCircleElement>('.cx-whole')!,
    sym: svg.querySelector<SVGGElement>('.cx-sym')!,
    letters: [...svg.querySelectorAll<SVGPathElement>('.cx-word path')],
  };
}

/** Hide everything, ready for playReveal (call before first paint to avoid a flash). */
export function prepareReveal(svg: SVGSVGElement) {
  if (reducedMotion()) return;
  const { arc, dots, letters } = parts(svg);
  const len = arc.getTotalLength();
  arc.style.strokeDasharray = `${len}`;
  arc.style.strokeDashoffset = `${len}`;
  dots.forEach((d) => { d.style.opacity = '0'; d.style.transform = 'scale(0)'; });
  letters.forEach((l) => (l.style.opacity = '0'));
}

/** The "Potential" reveal. speed > 1 plays faster. Resolves when the mark is at rest. */
export function playReveal(svg: SVGSVGElement, { delay = 0, speed = 1 } = {}): Promise<void> {
  const { arc, dots, whole, sym, letters } = parts(svg);
  if (reducedMotion()) {
    arc.style.strokeDashoffset = '0';
    dots.forEach((d) => { d.style.opacity = '1'; d.style.transform = 'none'; });
    letters.forEach((l) => (l.style.opacity = '1'));
    return Promise.resolve();
  }
  prepareReveal(svg);
  const t = (s: number) => (s * 1000) / speed + delay * 1000;
  const len = arc.getTotalLength();
  const anims: Animation[] = [];
  const fill: FillMode = 'both';
  anims.push(arc.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: t(1.1) - delay * 1000, delay: t(0), easing: EASE_DRAW, fill }));
  dots.forEach((d, i) => {
    anims.push(d.animate(
      [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.9)', offset: 0.55 }, { opacity: 1, transform: 'scale(1)' }],
      { duration: (0.42 * 1000) / speed, delay: t(0.85 + i * 0.06), easing: EASE_OUT, fill },
    ));
  });
  anims.push(whole.animate(
    [{ opacity: 0 }, { opacity: 0.8, offset: 0.4 }, { opacity: 0 }],
    { duration: (0.85 * 1000) / speed, delay: t(1.45), easing: 'ease-in-out', fill },
  ));
  anims.push(sym.animate([{ transform: 'scale(0.97)' }, { transform: 'scale(1)' }], { duration: (2.3 * 1000) / speed, delay: t(0), easing: EASE_OUT, fill }));
  sym.style.transformBox = 'fill-box';
  sym.style.transformOrigin = 'center';
  letters.forEach((l, i) => {
    l.style.transformBox = 'fill-box';
    anims.push(l.animate(
      [{ opacity: 0, transform: 'translateY(18%)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: (1 * 1000) / speed, delay: t(0.55 + i * 0.045), easing: EASE_OUT, fill },
    ));
  });
  return Promise.all(anims.map((a) => a.finished)).then(() => {
    // Commit the rest state, drop the animations so hover/loop can run cleanly.
    arc.style.strokeDashoffset = '0';
    dots.forEach((d) => { d.style.opacity = '1'; d.style.transform = 'none'; });
    letters.forEach((l) => (l.style.opacity = '1'));
    anims.forEach((a) => a.cancel());
  });
}

/** One light pass along the dots and the hairline O. Used on hover. */
export function pulsePotential(svg: SVGSVGElement, speed = 1) {
  if (reducedMotion()) return;
  const { dots, whole } = parts(svg);
  dots.forEach((d, i) => d.animate(
    [{ transform: 'scale(1)', fill: 'currentColor' }, { transform: 'scale(2)', fill: 'var(--cx-mark-accent, #BAA084)', offset: 0.4 }, { transform: 'scale(1)', fill: 'currentColor' }],
    { duration: 520 / speed, delay: (i * 45) / speed, easing: EASE_OUT },
  ));
  whole.animate([{ opacity: 0 }, { opacity: 0.45, offset: 0.5 }, { opacity: 0 }], { duration: 900 / speed, delay: 120 / speed, easing: 'ease-in-out' });
}

/** Idle loop for preloaders: the dots light up in sequence. Returns a stop function. */
export function loopPotential(svg: SVGSVGElement, period = 1.6): () => void {
  if (reducedMotion()) return () => undefined;
  const { dots } = parts(svg);
  const anims = dots.map((d, i) => d.animate(
    [{ opacity: 0.35, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1.7)', offset: 0.18 }, { opacity: 0.35, transform: 'scale(1)', offset: 0.5 }, { opacity: 0.35, transform: 'scale(1)' }],
    { duration: period * 1000, delay: i * 70, iterations: Infinity, easing: 'ease-in-out' },
  ));
  return () => anims.forEach((a) => a.cancel());
}

/** Wire hover (mouse) and focus to pulsePotential, at most once per 1.1 s. */
export function bindHover(target: HTMLElement | SVGElement, svg: SVGSVGElement) {
  let last = 0;
  const go = () => { const n = performance.now(); if (n - last > 1100) { last = n; pulsePotential(svg); } };
  target.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') go(); });
  target.addEventListener('focus', go);
}
