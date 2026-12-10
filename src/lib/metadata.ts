import type { Metadata } from 'next';
import { localize, locales, type Locale } from '@/lib/i18n';

/** The social share image (1200 × 630), used by every page. */
export const shareImage = {
  url: '/share-image-2.jpg',
  width: 1200,
  height: 630,
  alt: 'CADIEUX: Supercharge your health',
};

/** Title, description and language alternates for a page. */
export function pageMetadata(
  lang: Locale,
  path: string,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localize(lang, path),
      languages: Object.fromEntries(locales.map((l) => [l, localize(l, path)])),
    },
    openGraph: {
      title: `${title} · CADIEUX`,
      description,
      images: [shareImage],
    },
    twitter: { card: 'summary_large_image', images: [shareImage] },
  };
}

/** Narrow the `lang` route param; the layout has already rejected others. */
export function asLocale(lang: string): Locale {
  return (locales as readonly string[]).includes(lang)
    ? (lang as Locale)
    : 'en';
}
