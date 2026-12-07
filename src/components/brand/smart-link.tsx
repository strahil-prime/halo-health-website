'use client';

import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { useLocale } from '@/components/site/locale-provider';
import { platform } from '@/lib/env';
import { localize } from '@/lib/i18n';

type AnchorProps = Omit<ComponentProps<'a'>, 'href'>;

/**
 * Resolves the hrefs used in content:
 * - `/path`               a page of this site, in the current language
 * - `platform:assessment` the assessment in the platform app
 * - `platform:sign-in`    sign-in in the platform app
 * - anything else         passed through (`mailto:`, `https://`, `#id`)
 */
export function resolveHref(
  href: string,
  lang: Parameters<typeof localize>[0],
) {
  if (href === 'platform:assessment') return platform.assessment();
  if (href === 'platform:sign-in') return platform.signIn();
  if (href.startsWith('/')) return localize(lang, href);
  return href;
}

export function SmartLink({
  href,
  children,
  ...props
}: AnchorProps & { href: string; children: ReactNode }) {
  const { lang } = useLocale();
  const resolved = resolveHref(href, lang);
  if (resolved.startsWith('/') || resolved.startsWith('#')) {
    return (
      <Link href={resolved} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={resolved} {...props}>
      {children}
    </a>
  );
}
