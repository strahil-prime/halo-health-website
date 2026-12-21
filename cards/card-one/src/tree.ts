import { t } from './i18n';
import { GIFTS, MONO_PATHS } from './content';

const NS = 'http://www.w3.org/2000/svg';
export const VB = { w: 520, h: 740 };
const CX = 260, Y0 = 78, Y1 = 610, AMAX = 222, TURNS = 5;
const A = (y: number) => (AMAX * (y - Y0)) / (Y1 - Y0);
const TH = (y: number) => ((y - Y0) / (Y1 - Y0)) * Math.PI * 2 * TURNS;

// Each ornament wears its own colour from the agreed Direction 1 palette (brand book 08).
// Order: Nutrition, Movement, Sleep / Stress, Connection / No risky substances.
export const ORN_COLORS: { hex: string; light: boolean }[] = [
  { hex: '#B7AFA6', light: true },  // Warm stone
  { hex: '#393E50', light: false }, // Dusk navy
  { hex: '#E3E1E0', light: true },  // Mist white
  { hex: '#2C3541', light: false }, // Slate navy
  { hex: '#BAA084', light: true },  // Brass glow
  { hex: '#858989', light: false }, // Pewter
];
const rgb = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
const mix = (a: string, b: string, t: number) => '#' + rgb(a).map((v, k) => Math.round(v + (rgb(b)[k] - v) * t).toString(16).padStart(2, '0')).join('');
const ornGradients = ORN_COLORS.map(({ hex }, i) => `
<radialGradient id="g-orn-${i}" cx="0.38" cy="0.32" r="0.75">
  <stop offset="0" stop-color="${mix(hex, '#FFFFFF', 0.42)}"/><stop offset="0.5" stop-color="${hex}"/><stop offset="1" stop-color="${mix(hex, '#0A0A0B', 0.72)}"/>
</radialGradient>
<radialGradient id="g-orn-lit-${i}" cx="0.38" cy="0.32" r="0.75">
  <stop offset="0" stop-color="${mix(hex, '#FFF6E6', 0.7)}"/><stop offset="0.45" stop-color="${mix(hex, '#FFF6E6', 0.16)}"/><stop offset="1" stop-color="${mix(hex, '#2A2116', 0.55)}"/>
</radialGradient>`).join('');

export const DEFS = `${ornGradients}
<radialGradient id="g-dark" cx="0.38" cy="0.32" r="0.75">
  <stop offset="0" stop-color="#3a4158"/><stop offset="0.55" stop-color="#151E29"/><stop offset="1" stop-color="#0A0A0B"/>
</radialGradient>
<radialGradient id="g-lit" cx="0.38" cy="0.32" r="0.75">
  <stop offset="0" stop-color="#F3E6D2"/><stop offset="0.42" stop-color="#BAA084"/><stop offset="1" stop-color="#3A3022"/>
</radialGradient>
<radialGradient id="g-glow"><stop offset="0" stop-color="#BAA084" stop-opacity="0.75"/><stop offset="0.45" stop-color="#BAA084" stop-opacity="0.25"/><stop offset="1" stop-color="#BAA084" stop-opacity="0"/></radialGradient>
<radialGradient id="g-core"><stop offset="0" stop-color="#FFF8EC"/><stop offset="0.35" stop-color="#F6EBDA" stop-opacity="0.95"/><stop offset="1" stop-color="#BAA084" stop-opacity="0"/></radialGradient>
<radialGradient id="g-rim" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF4E2"/><stop offset="0.5" stop-color="#BAA084"/><stop offset="1" stop-color="#4A3D2C"/></radialGradient>
<radialGradient id="g-hl"><stop offset="0" stop-color="#fff" stop-opacity="0.5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="g-box" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2C3541"/><stop offset="1" stop-color="#0A0A0B"/></linearGradient>
`;

function ornamentMarkup(i: number) {
  const g = GIFTS[i];
  return `
<g class="orn${ORN_COLORS[i].light ? ' tone-light' : ''}" data-i="${i}" transform="translate(${g.x} ${g.y})" tabindex="0" role="button" aria-label="${t.orn(i + 1, g.pillar, false)}">
  <g class="sway">
    <circle class="orn-glow" r="62" fill="url(#g-glow)" opacity="0"/>
    <line x1="0" y1="-62" x2="0" y2="-49" class="orn-thread"/>
    <circle cx="0" cy="-45.5" r="3.6" class="orn-ring"/>
    <rect x="-6.5" y="-40" width="13" height="8.5" rx="1.6" class="orn-cap"/>
    <circle r="32" class="orn-sphere" fill="url(#g-orn-${i})"/>
    <g class="orn-lines">
      <ellipse rx="22" ry="32"/><ellipse rx="10" ry="32"/><line x1="0" y1="-32" x2="0" y2="32"/><ellipse rx="32" ry="7"/>
    </g>
    <ellipse class="orn-hl" cx="-12" cy="-15" rx="9" ry="5.5" fill="url(#g-hl)" transform="rotate(-35 -12 -15)"/>
  </g>
  <g class="orn-label" transform="translate(0 52)"><rect class="orn-label-bg" x="-40" y="-9" width="80" height="18" rx="9"/><text text-anchor="middle" dy="0.35em">${g.pillar}</text></g>
  <circle class="orn-hit" r="46" cy="-6"/>
</g>`;
}

export function treeMarkup() {
  const mono = MONO_PATHS.map((d) => `<path d="${d}"/>`).join('');
  return `
<svg class="tree" viewBox="22 0 476 ${VB.h}" preserveAspectRatio="xMidYMid meet" aria-label="${t.tree}">
  <defs>${DEFS}</defs>
  <circle class="topper-glow" cx="260" cy="44" r="78" fill="url(#g-glow)" opacity="0.55"/>
  <g class="helix">
    <path class="h-back"/><path class="h-rungs"/><path class="h-front"/>
    <g class="h-nodes"></g>
  </g>
  <g class="topper" transform="translate(238 16) scale(0.42)" fill="none" stroke="#E3E1E0" stroke-width="2.6" stroke-linecap="round">${mono}</g>
  ${GIFTS.map((_, i) => ornamentMarkup(i)).join('')}
  <g class="gift" transform="translate(205 618) scale(0.55)" tabindex="-1" role="button" aria-label="${t.giftLocked}" aria-disabled="true">
    <ellipse class="gift-glow" cx="100" cy="130" rx="190" ry="130" fill="url(#g-glow)" opacity="0"/>
    <ellipse class="gift-pulse p1" cx="100" cy="182" rx="120" ry="34"/>
    <ellipse class="gift-pulse p2" cx="100" cy="182" rx="120" ry="34"/>
    <rect x="40" y="104" width="120" height="78" fill="url(#g-box)" class="gift-box"/>
    <line class="gift-ribbon" x1="100" y1="104" x2="100" y2="182"/>
    <g class="gift-lid">
      <rect x="34" y="90" width="132" height="20" class="gift-lid-rect"/>
      <line class="gift-ribbon" x1="100" y1="90" x2="100" y2="110"/>
      <g class="gift-bow"><path d="M100 88 C86 68 68 72 76 84 C81 92 92 90 100 88 Z M100 88 C114 68 132 72 124 84 C119 92 108 90 100 88 Z M100 88 L90 102 M100 88 L111 102"/><circle cx="100" cy="88" r="3.6"/></g>
    </g>
    <rect class="gift-hit" x="0" y="40" width="200" height="160" fill="transparent"/>
  </g>
</svg>`;
}

/** Recomputes the helix for a phase. ~3 setAttribute calls, cheap enough for 30–60 fps. */
export function makeHelix(svg: SVGSVGElement) {
  const back = svg.querySelector('.h-back')!;
  const front = svg.querySelector('.h-front')!;
  const rungs = svg.querySelector('.h-rungs')!;
  const nodes = svg.querySelector('.h-nodes')!;
  const dots: SVGCircleElement[] = [];
  for (let k = 0; k < 12; k++) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('r', '1.9');
    nodes.appendChild(c);
    dots.push(c);
  }
  const STEP = 2.2;
  return (phase: number) => {
    let f = '', b = '', r = '';
    for (const off of [0, Math.PI]) {
      let cur = '', prevFront: boolean | null = null, prevX = 0, prevY = 0;
      for (let y = Y0; y <= Y1 + 0.01; y += STEP) {
        const t = TH(y) + phase + off;
        const x = CX + A(y) * Math.sin(t);
        const isFront = Math.cos(t) > 0;
        if (prevFront === null) { cur = `M${x.toFixed(1)} ${y.toFixed(1)}`; }
        else if (isFront !== prevFront) {
          cur += `L${x.toFixed(1)} ${y.toFixed(1)}`;
          if (prevFront) f += cur; else b += cur;
          cur = `M${x.toFixed(1)} ${y.toFixed(1)}`;
        } else cur += `L${x.toFixed(1)} ${y.toFixed(1)}`;
        prevFront = isFront; prevX = x; prevY = y;
      }
      void prevX; void prevY;
      if (prevFront) f += cur; else b += cur;
    }
    for (let y = Y0 + 8; y <= Y1; y += 6) {
      const s = A(y) * Math.sin(TH(y) + phase);
      if (Math.abs(s) < 1.5) continue;
      r += `M${(CX + s).toFixed(1)} ${y.toFixed(1)}H${(CX - s).toFixed(1)}`;
    }
    // crossing nodes: sin(TH(y)+phase) = 0  -> TH(y) = kπ - phase
    let n = 0;
    for (let k = 0; k < 14 && n < dots.length; k++) {
      const th = k * Math.PI - (phase % Math.PI);
      const y = Y0 + (th / (Math.PI * 2 * TURNS)) * (Y1 - Y0);
      if (y < Y0 + 10 || y > Y1) continue;
      dots[n].setAttribute('cx', '260');
      dots[n].setAttribute('cy', y.toFixed(1));
      dots[n].style.display = '';
      n++;
    }
    for (; n < dots.length; n++) dots[n].style.display = 'none';
    front.setAttribute('d', f);
    back.setAttribute('d', b);
    rungs.setAttribute('d', r);
  };
}

/** Large ornament for the open view. Upper and lower halves animate apart. */
export function openOrnamentMarkup() {
  const R = 140, k = 0.5523 * R;
  const top = `M${-R} 0 C${-R} ${-k} ${-k} ${-R} 0 ${-R} C${k} ${-R} ${R} ${-k} ${R} 0 Z`;
  const bot = `M${-R} 0 C${-R} ${k} ${-k} ${R} 0 ${R} C${k} ${R} ${R} ${k} ${R} 0 Z`;
  const merTop = (rx: number) => { const kx = 0.5523 * rx; return `M${-rx} 0 C${-rx} ${-k} ${-kx} ${-R} 0 ${-R} C${kx} ${-R} ${rx} ${-k} ${rx} 0`; };
  const merBot = (rx: number) => { const kx = 0.5523 * rx; return `M${-rx} 0 C${-rx} ${k} ${-kx} ${R} 0 ${R} C${kx} ${R} ${rx} ${k} ${rx} 0`; };
  let rays = '';
  for (let i = 0; i < 14; i++) {
    const a = (-180 + i * (360 / 14)) * Math.PI / 180;
    const r1 = 70, r2 = 230 + (i % 3) * 50;
    rays += `<line x1="${(Math.cos(a) * r1).toFixed(1)}" y1="${(Math.sin(a) * r1 * 0.45).toFixed(1)}" x2="${(Math.cos(a) * r2).toFixed(1)}" y2="${(Math.sin(a) * r2 * 0.5).toFixed(1)}" stroke-opacity="${i % 2 ? 0.22 : 0.45}"/>`;
  }
  let sparks = '';
  for (let i = 0; i < 22; i++) sparks += `<circle r="${(1 + (i * 37 % 10) / 4).toFixed(1)}"/>`;
  return `
<svg class="open-svg" viewBox="-260 -330 520 600" aria-hidden="true">
  <defs>${DEFS}</defs>
  <g class="o-light">
    <ellipse rx="260" ry="150" fill="url(#g-glow)"/>
    <g class="o-rays" stroke="#BAA084" stroke-width="0.9">${rays}</g>
    <ellipse class="o-core" rx="120" ry="44" fill="url(#g-core)"/>
  </g>
  <g class="o-lower">
    <path d="${bot}" fill="url(#g-dark)" class="o-shell"/>
    <g class="o-mer"><path d="${merBot(96)}"/><path d="${merBot(44)}"/><line x1="0" y1="0" x2="0" y2="${R}"/></g>
    <ellipse class="o-rim-lit" rx="${R}" ry="30" fill="url(#g-rim)"/>
  </g>
  <g class="o-iconwrap">
    <ellipse class="o-icon-disc" cx="0" cy="-20" rx="92" ry="76" fill="url(#g-core)"/>
    <g class="o-icon" transform="translate(0 -20) scale(2.05)"></g>
  </g>
  <g class="o-upper">
    <line class="o-thread" x1="0" y1="-900" x2="0" y2="${-R - 35}"/>
    <path d="${top}" fill="url(#g-dark)" class="o-shell"/>
    <g class="o-mer"><path d="${merTop(96)}"/><path d="${merTop(44)}"/><line x1="0" y1="${-R}" x2="0" y2="0"/></g>
    <ellipse class="o-rim" rx="${R}" ry="30"/>
    <ellipse cx="-58" cy="-86" rx="30" ry="15" fill="url(#g-hl)" transform="rotate(-35 -58 -86)"/>
    <rect x="-17" y="${-R - 17}" width="34" height="20" rx="3" class="o-cap"/>
    <circle cy="${-R - 26}" r="9" class="o-ring"/>
  </g>
  <rect class="o-seam" x="${-R}" y="-1.2" width="${2 * R}" height="2.4" rx="1.2"/>
  <g class="o-sparks">${sparks}</g>
</svg>`;
}
