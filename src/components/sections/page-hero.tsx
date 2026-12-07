'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Image from 'next/image';
import { useRef, type ReactNode } from 'react';
import { photos, type PhotoKey } from '@/assets/photos';
import { Pill, type PillVariants } from '@/components/brand/pill';
import { Magnetic } from '@/components/motion/magnetic';
import { ease, RevealLines } from '@/components/motion/reveal';
import { Slideshow } from '@/components/motion/slideshow';
import { Breadcrumbs, type Crumb } from './breadcrumbs';

export interface HeroAction {
  label: string;
  href: string;
  variant?: PillVariants['variant'];
}

/**
 * Inner-page hero: a full-bleed slideshow that drifts and crossfades (or a
 * single photograph), the headline set low on the left, and a gentle
 * scroll-out as the visitor moves on.
 */
export function PageHero({
  eyebrow,
  title,
  body,
  slides,
  crumbs,
  actions = [],
  aside,
}: {
  eyebrow: string;
  title: readonly string[];
  body?: string;
  slides: readonly PhotoKey[];
  crumbs?: Crumb[];
  actions?: HeroAction[];
  aside?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const first = slides[0] ?? 'hero';

  return (
    <section
      ref={ref}
      aria-labelledby="page-title"
      className="relative flex h-[92svh] min-h-[34rem] flex-col justify-end overflow-hidden bg-navy text-cream md:h-[52rem] md:max-h-[100svh] md:min-h-[40rem]"
    >
      <motion.div
        className="absolute inset-0"
        style={{ scale: reduce ? 1 : mediaScale }}
      >
        {slides.length > 1 ? (
          <Slideshow
            slides={slides}
            controlsClassName="top-28 right-[var(--page-gutter)] lg:top-auto lg:bottom-16"
          />
        ) : (
          <Image
            src={photos[first].src}
            alt={photos[first].alt}
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            className="animate-[kenburns-a_18s_var(--ease-out)_both] object-cover motion-reduce:animate-none"
          />
        )}
        <div className="pointer-events-none absolute inset-0 z-[3] scrim-page" />
      </motion.div>

      <motion.div
        className="pointer-events-none relative z-10 container-page pt-32 pb-12 md:pb-16"
        style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        {/* The headline may use the full width (so lines break naturally);
            the text and buttons below it stay in the left part, and the
            slideshow controls keep the bottom-right corner to themselves
            (top right below lg), so nothing can overlap at any width. */}
        <div>
          {crumbs ? (
            <Breadcrumbs
              items={crumbs}
              className="pointer-events-auto mb-8 hidden md:flex"
            />
          ) : null}
          <motion.p
            className="flex items-center gap-2 text-label"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
          >
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-current"
            />
            {eyebrow}
          </motion.p>
          <h1 id="page-title" className="mt-5 text-display md:mt-7">
            <RevealLines lines={title} italic={[1]} immediate delay={0.25} />
          </h1>
          <motion.div
            className="lg:max-w-[60%]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease }}
          >
            {body ? (
              <p className="mt-6 max-w-[34rem] text-body-l text-cream/90 md:mt-8">
                {body}
              </p>
            ) : null}
            {actions.length ? (
              <div className="pointer-events-auto mt-7 flex flex-wrap gap-2.5">
                {actions.map((a, i) => (
                  <Magnetic key={a.href} strength={0.2}>
                    <Pill
                      href={a.href}
                      variant={a.variant ?? (i === 0 ? 'cream' : 'glass')}
                    >
                      {a.label}
                    </Pill>
                  </Magnetic>
                ))}
              </div>
            ) : null}
            {aside}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
