// Final CADIEUX logo (Figma "✅Logo Final" 434:42099): a C drawn as an incomplete O.
// The solid arc is what we are today; the dotted side is the potential still to be reached.
// The card tells that story: the C draws itself, its dots appear, and once all six habits
// are opened the dotted side closes into a full O.

const R = 171.5;          // circle radius in logo units
const SW = 14.47;         // stroke of the C
const DOT = 2.91;         // dot radius
const GAP = 50;           // the C opens ±50° on the right
const rad = (d: number) => (d * Math.PI) / 180;
const pt = (deg: number, r = R) => [r * Math.cos(rad(deg)), r * Math.sin(rad(deg))].map((v) => +v.toFixed(2));

const [sx, sy] = pt(-GAP), [ex, ey] = pt(GAP);
/** the C: from the top-right, round the left side, to the bottom-right */
export const ARC_D = `M${sx} ${sy}A${R} ${R} 0 1 0 ${ex} ${ey}`;
/** the missing piece: the right side that completes the O */
export const CLOSE_D = `M${sx} ${sy}A${R} ${R} 0 0 1 ${ex} ${ey}`;
export const ARC_LEN = +(R * rad(360 - 2 * GAP)).toFixed(1);
export const CLOSE_LEN = +(R * rad(2 * GAP)).toFixed(1);
const DOTS = Array.from({ length: 9 }, (_, k) => pt(-40 + k * 10));

/** The symbol alone, centred on 0,0. `closable` adds the hidden arc that completes the O. */
export function symbolMarkup(closable = false) {
  return `<path class="lg-arc" d="${ARC_D}" stroke-width="${SW}" fill="none"/>`
    + `<g class="lg-dots">${DOTS.map(([x, y]) => `<circle class="lg-dot" cx="${x}" cy="${y}" r="${DOT}"/>`).join('')}</g>`
    + (closable ? `<path class="lg-close" d="${CLOSE_D}" stroke-width="${SW}" fill="none" stroke-dasharray="${CLOSE_LEN}" stroke-dashoffset="${CLOSE_LEN}"/>` : '');
}
export const SYMBOL_SVG = (cls = '', closable = false) =>
  `<svg class="${cls}" viewBox="-190 -190 380 380" aria-hidden="true" fill="currentColor" stroke="currentColor">${symbolMarkup(closable)}</svg>`;

// Logotype from the horizontal logo, viewBox 0 0 1720 423 (symbol centre at 178.7, 211.5)
const WORD = [
  'M625.316 157.476C614.865 144.112 600.505 134.342 584.237 129.529C567.969 124.716 550.605 125.1 534.565 130.626C518.526 136.153 504.61 146.547 494.76 160.36C484.91 174.173 479.616 190.715 479.616 207.68C479.616 224.645 484.91 241.187 494.76 254.999C504.61 268.812 518.526 279.206 534.565 284.733C550.605 290.26 567.969 290.643 584.237 285.83C600.505 281.017 614.865 271.247 625.316 257.883',
  'M676.997 296.979L757.307 134.663L834.789 296.979M705.674 237.018H807.711',
  'M893.612 126.181H949.031C970.646 126.181 991.376 134.767 1006.66 150.051C1021.94 165.335 1030.53 186.065 1030.53 207.68C1030.53 229.295 1021.94 250.024 1006.66 265.308C991.376 280.592 970.646 289.179 949.031 289.179H893.612V126.181Z',
  'M1108.9 116V298.677',
  'M1292.13 126.181H1200.85V289.179H1292.13M1200.85 207.68H1279.09',
  'M1356.93 117.13V223.978C1356.93 241.27 1363.79 257.854 1376.02 270.081C1388.25 282.309 1404.83 289.178 1422.12 289.178C1439.42 289.178 1456 282.309 1468.23 270.081C1480.46 257.854 1487.32 241.27 1487.32 223.978V117.13',
  'M1546.27 122.788L1691.62 294.719M1691.62 122.788L1546.27 294.719',
];
export const LOGO_SVG = `<svg class="logo" viewBox="0 30 1720 363" role="img" aria-label="CADIEUX" fill="currentColor" stroke="currentColor"><g transform="translate(178.7 211.5)">${symbolMarkup()}</g><g class="lg-word" fill="none" stroke-width="8.78" stroke-miterlimit="10">${WORD.map((d) => `<path d="${d}"/>`).join('')}</g></svg>`;
