'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { SiteCopy } from '@/content/site';
import type { Locale } from '@/lib/i18n';

interface LocaleContextValue {
  lang: Locale;
  copy: SiteCopy;
  /** Languages this page exists in (others fall back to English). */
  available: readonly Locale[];
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

/** Shares the current language and the site-wide copy with client islands. */
export function LocaleProvider({
  value,
  children,
}: {
  value: LocaleContextValue;
  children: ReactNode;
}) {
  return <LocaleContext value={value}>{children}</LocaleContext>;
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used inside LocaleProvider');
  return value;
}
