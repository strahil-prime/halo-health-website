// Instrument Serif has no Cyrillic. For Russian, the serif accent lines switch to Cormorant Garamond
// italic, sized up slightly to match Instrument Serif's taller letters. Loaded only when Russian is on.
import cyr from '@fontsource/cormorant-garamond/files/cormorant-garamond-cyrillic-500-italic.woff2?url';
import lat from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2?url';

let loaded: Promise<unknown> | null = null;
export function loadRuSerif() {
  if (loaded || !('FontFace' in window)) return loaded;
  const d = { style: 'italic', weight: '400', sizeAdjust: '112%' } as FontFaceDescriptors;
  const faces = [
    new FontFace('Cormorant RU', `url(${cyr}) format('woff2')`, { ...d, unicodeRange: 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116' }),
    new FontFace('Cormorant RU', `url(${lat}) format('woff2')`, { ...d, unicodeRange: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }),
  ];
  loaded = Promise.all(faces.map((f) => f.load().then(() => document.fonts.add(f)))).catch(() => {});
  return loaded;
}
