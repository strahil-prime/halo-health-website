import { t } from './i18n';

export const SITE_URL = 'https://cadieux-marketing-website.vercel.app/';
export const CARD_URL = 'https://cadieux-card-one.vercel.app/';

export interface Gift {
  readonly pillar: string;
  readonly tip: string[]; // lines of the serif headline
  readonly body: string;
  x: number; // sphere centre in tree viewBox units
  y: number;
}

// 3–2–1 from the base: Nutrition, Movement, Sleep / Stress, Connection / No risky substances.
// Copy comes from i18n.ts in the current language.
const POS: [number, number][] = [[100, 530], [260, 548], [420, 530], [174, 385], [346, 385], [260, 238]];
export const GIFTS: Gift[] = POS.map(([x, y], i) => ({
  x, y,
  get pillar() { return t.gifts[i].pillar; },
  get tip() { return t.gifts[i].tip; },
  get body() { return t.gifts[i].body; },
}));

export const SHARE = {
  get title() { return t.shareTitle; },
  get text() { return t.shareText; },
  url: CARD_URL,
};

export { LOGO_SVG, SYMBOL_SVG } from './logo';
