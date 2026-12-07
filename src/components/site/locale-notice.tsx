'use client';

import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Close } from '@/components/brand/icons';
import { useLocale } from '@/components/site/locale-provider';
import { localize } from '@/lib/i18n';

/**
 * Shown on pages that are not translated yet, when the visitor has chosen
 * Serbian or Russian: the page reads in English, the menus stay in their
 * language, and there is always a way back to a translated page.
 */
export function LocaleNotice() {
  const { lang, copy } = useLocale();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (lang === 'en') return;
    const timer = window.setTimeout(() => setOpen(true), 1200);
    return () => window.clearTimeout(timer);
  }, [lang]);
  if (lang === 'en') return null;
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="status"
          className="fixed bottom-24 left-4 z-40 flex max-w-[22rem] items-start gap-3 rounded-2xl bg-navy p-4 pr-3 text-cream shadow-[0_20px_50px_-20px_rgb(0_0_0/0.5)] lg:bottom-6 lg:left-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-label">
            <p>{copy.language.notice}</p>
            <Link
              href={localize(lang, '/')}
              className="mt-1.5 inline-block link-underline text-mist hover:text-cream"
            >
              {copy.language.noticeAction}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={copy.menu.close}
            className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-cream/10"
          >
            <Close className="size-4" />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
