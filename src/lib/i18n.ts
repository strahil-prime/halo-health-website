/**
 * Languages of the marketing site. English is the default and lives at the
 * root (`/programmes`); Serbian (Latin script) and Russian get a prefix
 * (`/sr/programmes`, `/ru/programmes`). `src/proxy.ts` maps the root onto the
 * `[lang]` segment, so every page is statically built once per language.
 */
export const locales = ['en', 'sr', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeMeta: Record<
  Locale,
  { code: string; native: string; english: string; htmlLang: string }
> = {
  en: { code: 'EN', native: 'English', english: 'English', htmlLang: 'en-GB' },
  sr: { code: 'SR', native: 'Srpski', english: 'Serbian', htmlLang: 'sr-Latn' },
  ru: { code: 'RU', native: 'Русский', english: 'Russian', htmlLang: 'ru' },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** `/programmes` in a language: `/programmes`, `/sr/programmes`… */
export function localize(lang: Locale, path: string) {
  if (!path.startsWith('/')) return path;
  if (lang === defaultLocale) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

/** The language and the language-free path of a pathname. */
export function splitLocale(pathname: string): { lang: Locale; path: string } {
  const [, first = '', ...rest] = pathname.split('/');
  if (isLocale(first) && first !== defaultLocale) {
    return { lang: first, path: `/${rest.join('/')}` };
  }
  if (first === defaultLocale)
    return { lang: 'en', path: `/${rest.join('/')}` };
  return { lang: defaultLocale, path: pathname || '/' };
}

/** Something translated: every language, or English plus some. */
export type Localized<T> = { en: T } & Partial<
  Record<Exclude<Locale, 'en'>, T>
>;

/** Pick a language's version, falling back to English. */
export function pick<T>(value: Localized<T>, lang: Locale): T {
  return value[lang] ?? value.en;
}
