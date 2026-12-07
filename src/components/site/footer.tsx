'use client';

import { useLenis } from 'lenis/react';
import Link from 'next/link';
import { ArrowUp } from '@/components/brand/icons';
import { Logo } from '@/components/brand/logo';
import { Pill } from '@/components/brand/pill';
import { LanguageMenu } from '@/components/site/language';
import { useLocale } from '@/components/site/locale-provider';
import { Reveal } from '@/components/motion/reveal';
import { localize } from '@/lib/i18n';

/** Site footer (Figma "12 Footer" 140:799). */
export function Footer() {
  const { lang, copy } = useLocale();
  const lenis = useLenis();
  const f = copy.footer;

  function toTop() {
    if (lenis) lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer className="theme-navy relative overflow-hidden pt-20 pb-10 md:pt-[5.5rem]">
      <div className="container-page flex flex-col items-center text-center">
        <Link
          href={localize(lang, '/')}
          aria-label={copy.menu.home}
          className="group"
        >
          <Logo animated className="h-7 md:h-[30px]" />
        </Link>

        <Reveal className="mt-14 grid w-full max-w-2xl grid-cols-3 gap-4 md:gap-24">
          {f.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-caption text-mist md:text-label">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-1.5 md:mt-6">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localize(lang, link.href)}
                      className="inline-block link-underline py-0.5 text-[15px] leading-[1.2] tracking-[-0.01em] text-cream md:text-2xl md:tracking-[-0.04em]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-14 flex w-full max-w-[35.5rem] flex-col items-center gap-4 rounded-2xl bg-cream/6 p-5 text-center md:flex-row md:justify-between md:py-3.5 md:pr-3.5 md:pl-6 md:text-left"
        >
          <p className="text-label text-cream/90">
            {f.tagline[0]}
            <br className="hidden md:block" /> {f.tagline[1]}
          </p>
          <Pill href="platform:assessment" variant="cream" size="md">
            {copy.cta.assessment}
          </Pill>
        </Reveal>

        <div className="mt-14 flex flex-col items-center gap-3 text-caption text-mist">
          <LanguageMenu tone="dark" />
          <p className="text-label">{f.contact}</p>
          <p className="max-w-md">{f.emergency}</p>
          <p>{f.rights}</p>
        </div>

        <button
          type="button"
          onClick={toTop}
          className="group mt-10 flex items-center gap-2 text-caption text-mist transition-colors hover:text-cream"
        >
          <span className="grid size-9 place-items-center rounded-full border border-navy-line transition-transform duration-500 ease-brand group-hover:-translate-y-1">
            <ArrowUp />
          </span>
          {f.backToTop}
        </button>
      </div>
    </footer>
  );
}
