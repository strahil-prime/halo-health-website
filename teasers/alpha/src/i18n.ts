/**
 * EN / SR (Latin) / RU for the teaser.
 * The language comes from ?lang=sr|ru, otherwise from the browser language.
 * Nothing is stored on the device: the choice travels in the URL.
 * Translatable elements carry data-i18n="key" (innerHTML) or
 * data-i18n-placeholder / -alt / -aria (attributes). English stays in the HTML.
 */
import PAGE from './i18n-page.json';
import SHARED from './i18n-shared.json';

export type Lang = 'en' | 'sr' | 'ru';
export const LANGS: Lang[] = ['en', 'sr', 'ru'];
type Dict = Record<string, Partial<Record<Lang, string>>>;
const DICT: Dict = { ...(SHARED as Dict), ...(PAGE as Dict) };

function detect(): Lang {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'sr' || q === 'ru') return q;
  for (const l of navigator.languages || [navigator.language]) {
    const p = l.toLowerCase().split('-')[0];
    // First supported language in the visitor's list wins.
    if (p === 'sr' || p === 'sh' || p === 'hr' || p === 'bs' || p === 'cnr') return 'sr';
    if (p === 'ru') return 'ru';
    if (p === 'en') return 'en';
  }
  return 'en';
}

export const LANG: Lang = detect();
const EXPLICIT = ['en', 'sr', 'ru'].includes(new URLSearchParams(location.search).get('lang') ?? '');

/** Translate a dictionary key; falls back to the given English text. */
export function t(key: string, en: string): string {
  if (LANG === 'en') return en;
  return DICT[key]?.[LANG] ?? en;
}

/** Add ?lang= to an internal URL, so the choice survives navigation. */
export function withLang(href: string, lang: Lang = LANG): string {
  if (!href.startsWith('/')) return href;
  const [pathAndQuery, hash] = href.split('#');
  const [path] = pathAndQuery!.split('?');
  // Once a language is chosen in the URL (even English) it is kept, so the
  // browser language never overrides the visitor's pick on the next page.
  const keep = lang !== 'en' || EXPLICIT;
  return `${path}${keep ? `?lang=${lang}` : ''}${hash ? `#${hash}` : ''}`;
}

export function applyI18n(root: ParentNode = document) {
  document.documentElement.lang = LANG === 'sr' ? 'sr-Latn' : LANG;
  if (LANG !== 'en') {
    root.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
      const v = DICT[el.dataset.i18n!]?.[LANG];
      if (v != null) el.innerHTML = v;
    });
    for (const [attr, data] of [['placeholder', 'i18nPlaceholder'], ['alt', 'i18nAlt'], ['aria-label', 'i18nAria']] as const) {
      root.querySelectorAll<HTMLElement>(`[data-${data.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase())}]`).forEach((el) => {
        const v = DICT[el.dataset[data]!]?.[LANG];
        if (v != null) el.setAttribute(attr, v);
      });
    }
    const title = DICT[`title:${location.pathname.replace(/\/$/, '') || '/'}`]?.[LANG];
    if (title) document.title = title;
  }
  // Internal links keep the language.
  root.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((a) => a.setAttribute('href', withLang(a.getAttribute('href')!)));
  // The switch.
  root.querySelectorAll<HTMLElement>('[data-lang]').forEach((nav) => {
    nav.innerHTML = '';
    for (const l of LANGS) {
      const a = document.createElement('a');
      a.href = `${location.pathname}${l === 'en' ? '?lang=en' : `?lang=${l}`}${location.hash}`;
      a.textContent = l.toUpperCase();
      a.lang = l === 'sr' ? 'sr-Latn' : l;
      a.hreflang = a.lang;
      a.setAttribute('aria-label', { en: 'English', sr: 'Srpski', ru: 'Русский' }[l]);
      if (l === LANG) a.setAttribute('aria-current', 'true');
      nav.append(a);
    }
  });
}

// Safari can restore a page from its back/forward cache with the language it
// was rendered in, even if the URL now asks for another one: reload then.
window.addEventListener('pageshow', (e) => {
  if (e.persisted && detect() !== LANG) location.reload();
});
