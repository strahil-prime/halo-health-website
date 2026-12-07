'use client';

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Eyebrow } from '@/components/brand/eyebrow';
import { Check } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { Reveal, RevealLines } from '@/components/motion/reveal';
import { legal, legalCounsel, type LegalDoc } from '@/content/legal';
import { cn } from '@/lib/utils';
import { Breadcrumbs } from './breadcrumbs';

/** Shared legal template: tabs, "In short", sticky contents, sections. */
export function LegalView({ doc }: { doc: LegalDoc }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = doc.sections
      .map((_, i) => document.getElementById(`s-${i + 1}`))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0];
        if (visible) setActive(els.indexOf(visible.target as HTMLElement));
      },
      { rootMargin: '-20% 0px -60% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [doc]);

  return (
    <>
      <section className="theme-sand pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="container-page">
          <Breadcrumbs items={[{ label: doc.tab }]} className="mb-8" />
          <nav
            aria-label="Legal"
            className="-mx-[var(--page-gutter)] no-scrollbar flex gap-2 overflow-x-auto px-[var(--page-gutter)]"
          >
            {legal.map((d) => (
              <SmartLink
                key={d.slug}
                href={`/${d.slug}`}
                aria-current={d.slug === doc.slug ? 'page' : undefined}
                className={cn(
                  'relative flex h-10 shrink-0 items-center rounded-full border px-4 text-label transition-colors duration-500',
                  d.slug === doc.slug
                    ? 'border-navy text-cream'
                    : 'border-navy/20 hover-fine:border-navy',
                )}
              >
                {d.slug === doc.slug && (
                  <motion.span
                    layoutId="legal-tab"
                    className="absolute inset-0 rounded-full bg-navy"
                  />
                )}
                <span className="relative">{d.tab}</span>
              </SmartLink>
            ))}
          </nav>
          <h1 id="page-title" className="mt-10 text-display md:mt-14">
            <RevealLines lines={doc.title} italic={[1]} immediate delay={0.1} />
          </h1>
          <p className="mt-6 text-caption text-muted-foreground">
            Last updated {doc.updated}
          </p>
        </div>
      </section>
      <section className="section-y pt-12 md:pt-16">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <div className="flex flex-col gap-4 lg:sticky lg:top-28">
              <nav aria-label="Contents" className="hidden lg:block">
                <p className="text-caption text-muted-foreground">Contents</p>
                <ol className="mt-4 flex flex-col">
                  {doc.sections.map((s, i) => (
                    <li key={s.title}>
                      <a
                        href={`#s-${i + 1}`}
                        className={cn(
                          'flex gap-3 border-l py-2 pl-4 text-label transition-colors duration-500',
                          active === i
                            ? 'border-navy text-navy'
                            : 'border-border text-muted-foreground hover:text-navy',
                        )}
                      >
                        <span className="tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="rounded-2xl bg-card p-5">
                <p className="text-label">Questions about this page?</p>
                <p className="mt-2 text-caption text-muted-foreground">
                  Write to us and a person will reply.
                </p>
                <Pill
                  href="/contact"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                >
                  Contact us
                </Pill>
              </div>
            </div>
          </aside>
          <div className="lg:col-span-8 lg:col-start-5">
            <Reveal className="rounded-3xl bg-navy p-6 text-cream md:p-10">
              <Eyebrow>In short</Eyebrow>
              <ul className="mt-6 flex flex-col gap-4">
                {doc.summary.map((t) => (
                  <li key={t} className="flex gap-3 text-body-l">
                    <Check className="mt-2 size-3.5 shrink-0 text-mist" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div className="mt-12">
              {doc.sections.map((s, i) => (
                <section
                  key={s.title}
                  id={`s-${i + 1}`}
                  className="scroll-mt-28 border-t border-border py-10"
                >
                  <Reveal y={16}>
                    <p className="font-display text-[1.5rem] text-taupe italic">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h2 className="mt-2 text-title">{s.title}</h2>
                    <p className="mt-4 text-body-l">{s.lead}</p>
                    <p className="mt-4 text-label text-muted-foreground">
                      {legalCounsel}
                    </p>
                  </Reveal>
                </section>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
