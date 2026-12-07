'use client';

import { useLenis } from 'lenis/react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Flag } from '@/components/brand/flag';
import { ArrowRight, Chevron, Close, Menu } from '@/components/brand/icons';
import { Logo } from '@/components/brand/logo';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import {
  LanguageMenu,
  LanguageSegments,
  LanguageSheet,
} from '@/components/site/language';
import { useLocale } from '@/components/site/locale-provider';
import { localeMeta, localize, splitLocale } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Floating header (Figma "Nav/Floating · Language" 141:452 and "Nav/Mobile"
 * 142:732). A cream pill that floats over the hero, tucks away while the
 * visitor reads down the page and returns the moment they scroll up. On
 * phones it opens a full-screen navy menu and a language sheet.
 */
export function Header() {
  const { lang, copy } = useLocale();
  const pathname = usePathname();
  const { path } = splitLocale(pathname);
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const lenis = useLenis();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    if (Math.abs(y - previous) < 4) return;
    setHidden(y > 520 && y > previous);
  });

  // Close overlays on navigation.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSheetOpen(false);
  }

  // While an overlay is open: freeze the page behind it.
  useEffect(() => {
    const locked = menuOpen || sheetOpen;
    if (!locked) return;
    document.documentElement.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      document.documentElement.style.overflow = '';
      lenis?.start();
    };
  }, [menuOpen, sheetOpen, lenis]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const closeSheet = () => setSheetOpen(false);
  const activeHref = copy.nav.find(
    (item) => path === item.href || path.startsWith(`${item.href}/`),
  )?.href;

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-6 lg:px-10"
        initial={false}
        animate={{ y: hidden && !menuOpen ? '-140%' : '0%' }}
        transition={{ duration: 0.6, ease }}
      >
        <div
          className={cn(
            'relative mx-auto flex h-14 max-w-[85rem] items-center justify-between rounded-full bg-cream pr-2 pl-5 text-navy transition-[box-shadow,background-color] duration-500 lg:h-[3.25rem] lg:pl-6',
            scrolled
              ? 'shadow-[0_10px_40px_-18px_rgb(34_50_63/0.45)] ring-1 ring-navy/6'
              : 'shadow-[0_4px_12px_rgb(33_41_64/0.06)]',
            menuOpen && 'bg-cream shadow-none',
          )}
        >
          <Link
            href={localize(lang, '/')}
            aria-label={copy.menu.home}
            className="group -ml-1 flex h-10 items-center px-1"
          >
            <Logo animated className="h-[18px] lg:h-5" />
          </Link>

          {/* Desktop links */}
          <nav
            aria-label="Main"
            className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 xl:block"
            onMouseLeave={() => setHovered(null)}
          >
            <ul className="flex items-center">
              {copy.nav.map((item) => {
                const active = item.href === activeHref;
                return (
                  <li key={item.href}>
                    <Link
                      href={localize(lang, item.href)}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      className={cn(
                        'relative flex h-9 items-center px-2.5 text-label whitespace-nowrap transition-opacity duration-300 min-[1360px]:px-4',
                        activeHref && !active && 'opacity-50 hover:opacity-100',
                      )}
                    >
                      {hovered === item.href ? (
                        <motion.span
                          layoutId="nav-hover"
                          className="absolute inset-0 rounded-full bg-navy/6"
                          transition={{ duration: 0.4, ease }}
                        />
                      ) : null}
                      <span className="relative">{item.label}</span>
                      {active ? (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-navy"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 xl:flex">
            <LanguageMenu />
            <span aria-hidden="true" className="h-4 w-px bg-line" />
            <SmartLink
              href="platform:sign-in"
              className="link-underline px-1 text-label whitespace-nowrap"
            >
              {copy.cta.signIn}
            </SmartLink>
            <Pill href="platform:assessment" size="md">
              {copy.cta.assessment}
            </Pill>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-1 xl:hidden">
            {!menuOpen ? (
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                aria-haspopup="dialog"
                aria-label={`${copy.menu.language}: ${localeMeta[lang].native}`}
                className="flex h-10 items-center gap-1.5 rounded-full px-2.5 text-label"
              >
                <Flag lang={lang} />
                {localeMeta[lang].code}
                <Chevron />
              </button>
            ) : null}
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? copy.menu.close : copy.menu.open}
              onClick={() => setMenuOpen((o) => !o)}
              className={cn(
                'grid size-10 place-items-center rounded-full transition-colors duration-300',
                menuOpen ? 'bg-navy text-cream' : 'bg-sand text-navy',
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? 'close' : 'menu'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="grid place-items-center"
                >
                  {menuOpen ? <Close /> : <Menu />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} activeHref={activeHref} />
      <LanguageSheet open={sheetOpen} onClose={closeSheet} />
    </>
  );
}

function MobileMenu({
  open,
  activeHref,
}: {
  open: boolean;
  activeHref?: string;
}) {
  const { lang, copy } = useLocale();
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="theme-navy fixed inset-0 z-40 flex flex-col overflow-y-auto px-5 pt-24 pb-[max(1.5rem,env(safe-area-inset-bottom))] xl:hidden"
          initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
          exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
          transition={{ duration: 0.7, ease }}
        >
          <nav aria-label="Main">
            <motion.ul
              initial="hidden"
              animate="shown"
              transition={{ staggerChildren: 0.06, delayChildren: 0.18 }}
            >
              {copy.nav.map((item) => (
                <motion.li
                  key={item.href}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    shown: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.6, ease },
                    },
                  }}
                  className="border-b border-navy-line"
                >
                  <Link
                    href={localize(lang, item.href)}
                    aria-current={item.href === activeHref ? 'page' : undefined}
                    className="group flex items-center justify-between gap-4 py-4 active:opacity-70"
                  >
                    <span>
                      <span className="block font-display text-[2rem] leading-none tracking-[-0.01em]">
                        {item.label}
                      </span>
                      <span className="mt-1.5 block text-caption text-mist">
                        {item.hint}
                      </span>
                    </span>
                    <ArrowRight className="size-5 transition-transform duration-300 group-active:translate-x-1" />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </nav>
          <motion.div
            className="mt-auto pt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease }}
          >
            <p className="mb-3 text-caption text-mist">{copy.menu.language}</p>
            <LanguageSegments />
            <div className="mt-5 grid gap-3">
              <Pill
                href="platform:assessment"
                variant="cream"
                className="w-full"
              >
                {copy.cta.assessment}
              </Pill>
              <Pill
                href="platform:sign-in"
                variant="outline"
                className="w-full"
              >
                {copy.cta.signIn}
              </Pill>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
