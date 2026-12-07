'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { Check, Chevron } from '@/components/brand/icons';
import { Flag } from '@/components/brand/flag';
import { useLocale } from '@/components/site/locale-provider';
import {
  localeMeta,
  locales,
  localize,
  splitLocale,
  type Locale,
} from '@/lib/i18n';
import { cn } from '@/lib/utils';

const ease = [0.22, 1, 0.36, 1] as const;

/** Go to the same page in another language, keeping the scroll position. */
export function useSwitchLanguage() {
  const router = useRouter();
  const pathname = usePathname();
  return (next: Locale) => {
    const { path } = splitLocale(pathname);
    const hash = typeof window === 'undefined' ? '' : window.location.hash;
    router.push(localize(next, path) + hash, { scroll: false });
  };
}

/**
 * Desktop language switcher (Figma "Language Switcher" 141:449): flag and
 * code; opens a small menu with the native names and a check on the current
 * one. Arrow keys move, Escape closes.
 */
export function LanguageMenu({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const { lang, copy } = useLocale();
  const switchTo = useSwitchLanguage();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!wrap.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    items.current[locales.indexOf(lang)]?.focus();
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, lang]);

  return (
    <div ref={wrap} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${copy.menu.language}: ${localeMeta[lang].native}`}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex h-8 items-center gap-1.5 rounded-full pr-2.5 pl-2 text-label transition-colors duration-300',
          tone === 'light'
            ? 'hover-fine:bg-navy/6'
            : 'text-cream hover-fine:bg-cream/10',
          open && (tone === 'light' ? 'bg-navy/6' : 'bg-cream/10'),
        )}
      >
        <Flag lang={lang} />
        {localeMeta[lang].code}
        <Chevron
          className={cn(
            'transition-transform duration-300',
            open && 'rotate-180',
          )}
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.28, ease }}
            className={cn(
              'absolute top-[calc(100%+12px)] left-1/2 z-50 w-48 origin-top -translate-x-1/2 rounded-2xl p-1.5 shadow-[0_20px_50px_-20px_rgb(34_50_63/0.45)]',
              tone === 'light'
                ? 'bg-cream text-navy ring-1 ring-line'
                : 'bg-navy text-cream ring-1 ring-navy-line',
            )}
            onKeyDown={(event) => {
              const index = items.current.findIndex(
                (el) => el === document.activeElement,
              );
              if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                event.preventDefault();
                const step = event.key === 'ArrowDown' ? 1 : -1;
                items.current[
                  (index + step + locales.length) % locales.length
                ]?.focus();
              }
            }}
          >
            {locales.map((code, i) => (
              <button
                key={code}
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={code === lang}
                lang={localeMeta[code].htmlLang}
                onClick={() => {
                  setOpen(false);
                  if (code !== lang) switchTo(code);
                }}
                className={cn(
                  'flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-label transition-colors duration-200 outline-none',
                  tone === 'light'
                    ? 'hover:bg-sand focus-visible:bg-sand'
                    : 'hover:bg-cream/10 focus-visible:bg-cream/10',
                )}
              >
                <Flag lang={code} className="size-5" />
                <span className="flex-1">{localeMeta[code].native}</span>
                {code === lang ? <Check /> : null}
              </button>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/** Three-way language control for the mobile menu and the footer. */
export function LanguageSegments({ className }: { className?: string }) {
  const { lang } = useLocale();
  const switchTo = useSwitchLanguage();
  return (
    <div
      role="radiogroup"
      className={cn(
        'flex rounded-full bg-cream/6 p-1 ring-1 ring-navy-line',
        className,
      )}
    >
      {locales.map((code) => (
        <button
          key={code}
          type="button"
          role="radio"
          aria-checked={code === lang}
          lang={localeMeta[code].htmlLang}
          onClick={() => code !== lang && switchTo(code)}
          className="relative flex h-10 flex-1 items-center justify-center gap-2 rounded-full text-label"
        >
          {code === lang ? (
            <motion.span
              layoutId="lang-segment"
              className="absolute inset-0 rounded-full bg-cream"
              transition={{ duration: 0.45, ease }}
            />
          ) : null}
          <span
            className={cn(
              'relative flex items-center gap-2 transition-colors duration-300',
              code === lang ? 'text-navy' : 'text-cream',
            )}
          >
            <Flag lang={code} />
            {localeMeta[code].native}
          </span>
        </button>
      ))}
    </div>
  );
}

/**
 * Mobile language bottom sheet (Figma 143:1359): three options with native
 * and English names, and a button that confirms in the chosen language.
 */
export function LanguageSheet({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang, copy } = useLocale();
  const switchTo = useSwitchLanguage();
  const [choice, setChoice] = useState<Locale>(lang);
  const titleId = useId();
  const sheet = useRef<HTMLDivElement>(null);

  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) setChoice(lang);
  }

  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) =>
      event.key === 'Escape' && closeRef.current();
    document.addEventListener('keydown', onKey);
    sheet.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.button
            type="button"
            aria-label={copy.menu.close}
            className="absolute inset-0 bg-navy/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            ref={sheet}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.5, ease }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 500) onClose();
            }}
            className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-cream px-5 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-navy outline-none"
          >
            <div
              className="mx-auto mb-5 h-1 w-10 rounded-full bg-navy/20"
              aria-hidden="true"
            />
            <h2 id={titleId} className="text-h3">
              {copy.language.title}
            </h2>
            <p className="mt-2 text-label text-navy/70">{copy.language.body}</p>
            <div role="radiogroup" className="mt-5 grid gap-2.5">
              {locales.map((code) => {
                const selected = code === choice;
                return (
                  <button
                    key={code}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setChoice(code)}
                    className={cn(
                      'flex min-h-16 items-center gap-3.5 rounded-2xl border px-4 text-left transition-colors duration-300',
                      selected ? 'border-navy bg-sand' : 'border-line',
                    )}
                  >
                    <Flag lang={code} className="size-7" />
                    <span className="flex-1" lang={localeMeta[code].htmlLang}>
                      <span className="block text-base">
                        {localeMeta[code].native}
                      </span>
                      <span className="block text-caption text-navy/60">
                        {localeMeta[code].english}
                      </span>
                    </span>
                    <span
                      className={cn(
                        'grid size-6 place-items-center rounded-full border transition-colors duration-300',
                        selected
                          ? 'border-navy bg-navy text-cream'
                          : 'border-navy/30',
                      )}
                    >
                      {selected ? <Check className="size-3.5" /> : null}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                if (choice !== lang) switchTo(choice);
              }}
              className="mt-5 h-13 w-full rounded-full bg-navy text-base text-cream transition-transform active:scale-[0.98]"
              lang={localeMeta[choice].htmlLang}
            >
              {copy.language.continueIn[choice]}
            </button>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
