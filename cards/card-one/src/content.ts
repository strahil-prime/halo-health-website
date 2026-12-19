export const SITE_URL = 'https://cadieux-marketing-website.vercel.app/';
export const CARD_URL = 'https://cadieux-card-one.vercel.app/';

export interface Gift {
  pillar: string;
  tip: string[]; // lines of the serif headline
  body: string;
  x: number; // sphere centre in tree viewBox units
  y: number;
}

// 3–2–1 from the base: Nutrition, Movement, Sleep / Stress, Connection / No risky substances
export const GIFTS: Gift[] = [
  { pillar: 'Nutrition', tip: ['Food as', 'medicine'], body: 'Eat colour, fibre and protein at every meal. What is on your plate today shapes how you age tomorrow.', x: 100, y: 530 },
  { pillar: 'Movement', tip: ['Strength is', 'the new youth'], body: 'Walk every day and lift something heavy twice a week. Muscle is one of the best investments in a long life.', x: 260, y: 548 },
  { pillar: 'Sleep', tip: ['Sleep is the', 'first medicine'], body: 'Seven to nine hours, on the same rhythm every night. Your body does its finest repair work in the dark.', x: 420, y: 530 },
  { pillar: 'Stress', tip: ['Time is the', 'new luxury'], body: 'Guard a few unhurried minutes each day. Slow breathing, a quiet walk: calm is a skill you can train.', x: 174, y: 385 },
  { pillar: 'Connection', tip: ['Together,', 'we live longer'], body: 'Close relationships are among the strongest signs of a long, healthy life. Call someone you love today.', x: 346, y: 385 },
  { pillar: 'No risky substances', tip: ['Clarity is the', 'real indulgence'], body: 'Less alcohol, no tobacco. Give your body a clear head and your future self a reason to thank you.', x: 260, y: 238 },
];

export const SHARE = {
  title: 'Six gifts for a longer life · CADIEUX',
  text: 'A season’s card from CADIEUX Longevity: open six ornaments and unwrap six small habits for a longer life.',
  url: CARD_URL,
};

// Monogram (two strands) from the final CADIEUX logo, viewBox 0 0 104 132
export const MONO_PATHS = [
  'M102.0 28.4L101.4 25.1L100.6 21.9L99.5 18.7L98.1 15.6L96.4 12.7L94.3 10.2L92.1 8.0L89.5 6.2L86.7 4.7L83.8 3.8L80.8 3.3L77.6 3.2L74.5 3.5L71.4 4.2L68.4 5.3L65.5 6.6L62.7 8.1L60.1 9.7L57.6 11.5L55.3 13.2L53.1 14.8L51.0 16.2L48.9 17.5L46.9 18.7L44.8 19.6L42.7 20.3L40.4 20.8L38.1 21.3L35.5 21.7L32.9 21.9L30.1 22.3L27.2 22.7L24.2 23.3L21.2 24.0L18.2 25.0L15.3 26.3L12.5 27.8L9.9 29.8L7.6 32.0L5.5 34.5L3.8 37.2L2.5 40.2L1.7 43.4L1.2 46.7L1.2 50.1L1.6 53.5L2.3 56.7L3.4 59.9L4.7 63.1L6.2 66.0L7.8 68.8L9.6 71.4L11.3 73.9L12.9 76.2L14.4 78.4L15.8 80.6L17.0 82.7L18.0 84.9L18.9 87.1L19.6 89.4L20.2 91.9L20.7 94.5L21.1 97.3L21.6 100.2L22.1 103.3L22.8 106.4L23.5 109.6L24.6 112.8L25.9 115.9L27.4 118.9L29.2 121.7L31.3 124.1L33.7 126.4L36.3 128.1L39.0 129.5L42.0 130.3L45.0 130.8L48.1 130.8L51.2 130.3L54.3 129.4L57.2 128.3L60.1 126.7L62.8 125.0L65.3 123.1L67.6 121.2L69.9 119.2L72.0 117.3L74.0 115.4L75.9 113.8L77.8 112.2L79.7 110.9L81.7 109.8L83.8 108.9L86.1 108.1L88.4 107.4L90.9 106.7L93.5 106.1L96.3 105.4L99.1 104.6L102.0 103.6',
  'M102.0 28.4L99.1 27.4L96.3 26.6L93.5 25.9L90.9 25.3L88.4 24.6L86.1 23.9L83.8 23.1L81.7 22.2L79.7 21.1L77.8 19.8L75.9 18.2L74.0 16.6L72.0 14.8L69.9 12.8L67.6 10.9L65.3 8.9L62.8 7.0L60.1 5.3L57.2 3.8L54.3 2.6L51.2 1.7L48.1 1.3L45.0 1.2L42.0 1.7L39.0 2.5L36.3 3.9L33.7 5.6L31.3 7.9L29.2 10.3L27.4 13.1L25.9 16.1L24.6 19.2L23.5 22.4L22.8 25.6L22.1 28.8L21.6 31.8L21.1 34.7L20.7 37.5L20.2 40.1L19.6 42.6L18.9 44.9L18.0 47.1L17.0 49.3L15.8 51.5L14.4 53.6L12.9 55.8L11.3 58.1L9.6 60.6L7.8 63.2L6.2 66.0L4.7 68.9L3.4 72.1L2.3 75.3L1.6 78.5L1.2 81.9L1.2 85.3L1.7 88.6L2.5 91.8L3.8 94.8L5.5 97.5L7.6 100.0L9.9 102.2L12.5 104.2L15.3 105.7L18.2 107.0L21.2 108.0L24.2 108.8L27.2 109.3L30.1 109.7L32.9 110.1L35.5 110.4L38.1 110.7L40.4 111.2L42.7 111.8L44.8 112.4L46.9 113.4L48.9 114.5L51.0 115.8L53.1 117.3L55.3 118.9L57.6 120.5L60.1 122.3L62.7 123.9L65.5 125.4L68.4 126.7L71.4 127.8L74.5 128.5L77.6 128.8L80.8 128.7L83.8 128.2L86.7 127.3L89.5 125.8L92.1 124.0L94.3 121.8L96.4 119.3L98.1 116.4L99.5 113.4L100.6 110.1L101.4 106.9L102.0 103.6',
];

export const MONO_SVG = (cls = '') =>
  `<svg class="${cls}" viewBox="0 0 104 132" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${MONO_PATHS.map((d) => `<path d="${d}"/>`).join('')}</svg>`;

const H = {
  s1: 'M57.4 14.8L57.1 13.1L56.6 11.4L56.0 9.7L55.2 8.2L54.3 6.7L53.1 5.4L51.9 4.2L50.4 3.3L48.8 2.5L47.2 2.0L45.5 1.7L43.7 1.7L42.0 1.9L40.2 2.2L38.5 2.8L36.9 3.5L35.4 4.3L33.9 5.1L32.5 6.0L31.2 6.9L30.0 7.7L28.8 8.5L27.6 9.1L26.5 9.7L25.3 10.2L24.1 10.6L22.8 10.9L21.5 11.1L20.1 11.3L18.6 11.5L17.1 11.6L15.4 11.9L13.8 12.1L12.0 12.5L10.4 13.1L8.7 13.7L7.1 14.5L5.7 15.6L4.4 16.7L3.2 18.0L2.3 19.4L1.6 21.0L1.1 22.7L0.8 24.4L0.8 26.1L1.1 27.9L1.5 29.6L2.0 31.3L2.8 32.9L3.6 34.4L4.5 35.9L5.5 37.2L6.5 38.5L7.4 39.7L8.2 40.9L9.0 42.0L9.7 43.1L10.3 44.3L10.8 45.4L11.1 46.6L11.5 47.9L11.8 49.3L12.0 50.7L12.3 52.2L12.6 53.8L12.9 55.5L13.4 57.1L13.9 58.8L14.7 60.4L15.5 62.0L16.5 63.5L17.7 64.7L19.1 65.9L20.5 66.8L22.1 67.5L23.7 68.0L25.4 68.2L27.2 68.2L28.9 68.0L30.6 67.5L32.3 66.9L33.9 66.1L35.4 65.2L36.8 64.2L38.1 63.2L39.4 62.1L40.6 61.1L41.7 60.2L42.8 59.3L43.8 58.5L44.9 57.8L46.1 57.3L47.2 56.8L48.5 56.3L49.8 56.0L51.2 55.7L52.7 55.3L54.2 55.0L55.8 54.5L57.4 54.0',
  s2: 'M57.4 14.8L55.8 14.3L54.2 13.9L52.7 13.5L51.2 13.2L49.8 12.9L48.5 12.5L47.2 12.1L46.1 11.6L44.9 11.0L43.8 10.3L42.8 9.5L41.7 8.7L40.6 7.7L39.4 6.7L38.1 5.7L36.8 4.7L35.4 3.7L33.9 2.8L32.3 2.0L30.6 1.4L28.9 0.9L27.2 0.7L25.4 0.6L23.7 0.9L22.1 1.3L20.5 2.1L19.1 3.0L17.7 4.1L16.5 5.4L15.5 6.8L14.7 8.4L13.9 10.0L13.4 11.7L12.9 13.4L12.6 15.0L12.3 16.6L12.0 18.1L11.8 19.6L11.5 20.9L11.1 22.2L10.8 23.4L10.3 24.6L9.7 25.7L9.0 26.8L8.2 28.0L7.4 29.1L6.5 30.3L5.5 31.6L4.5 33.0L3.6 34.4L2.8 35.9L2.0 37.6L1.5 39.3L1.1 41.0L0.8 42.7L0.8 44.5L1.1 46.2L1.6 47.9L2.3 49.4L3.2 50.8L4.4 52.1L5.7 53.3L7.1 54.3L8.7 55.1L10.4 55.8L12.0 56.3L13.8 56.7L15.4 57.0L17.1 57.2L18.6 57.4L20.1 57.5L21.5 57.7L22.8 58.0L24.1 58.3L25.3 58.6L26.5 59.1L27.6 59.7L28.8 60.4L30.0 61.1L31.2 62.0L32.5 62.8L33.9 63.7L35.4 64.6L36.9 65.4L38.5 66.1L40.2 66.6L42.0 67.0L43.7 67.2L45.5 67.1L47.2 66.8L48.8 66.4L50.4 65.6L51.9 64.7L53.1 63.5L54.3 62.2L55.2 60.7L56.0 59.1L56.6 57.4L57.1 55.7L57.4 54.0',
  word: [
    'M103.6 26.7C101.7 24.2 99.1 22.5 96.1 21.6C93.2 20.7 90.0 20.8 87.1 21.8C84.2 22.8 81.7 24.7 79.9 27.2C78.1 29.7 77.1 32.7 77.1 35.8C77.1 38.9 78.1 41.9 79.9 44.4C81.7 46.9 84.2 48.8 87.1 49.8C90.0 50.8 93.2 50.9 96.1 50.0C99.1 49.1 101.7 47.4 103.6 44.9',
    'M113.0 52.0L127.6 22.5L141.7 52.0M118.2 41.1H136.8',
    'M152.4 21.0H162.5C166.4 21.0 170.2 22.5 173.0 25.3C175.7 28.1 177.3 31.9 177.3 35.8C177.3 39.7 175.7 43.5 173.0 46.3C170.2 49.1 166.4 50.6 162.5 50.6H152.4V21.0Z',
    'M191.6 19.1V52.3',
    'M224.9 21.0H208.3V50.6H224.9M208.3 35.8H222.5',
    'M236.7 19.3V38.8C236.7 41.9 237.9 44.9 240.2 47.1C242.4 49.4 245.4 50.6 248.5 50.6C251.7 50.6 254.7 49.4 256.9 47.1C259.1 44.9 260.4 41.9 260.4 38.8V19.3',
    'M271.1 20.4L297.6 51.6M297.6 20.4L271.1 51.6',
  ],
};

export const LOGO_SVG = `<svg class="logo" viewBox="0 0 299 69" role="img" aria-label="CADIEUX" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="${H.s1}" stroke-width="1.6"/><path d="${H.s2}" stroke-width="1.3"/>${H.word.map((d) => `<path d="${d}" stroke-width="1.6" stroke-linecap="butt" stroke-linejoin="miter"/>`).join('')}</svg>`;
