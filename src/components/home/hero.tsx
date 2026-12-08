'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { photos } from '@/assets/photos';
import { ArrowUpRight } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { useLocale } from '@/components/site/locale-provider';
import { Magnetic } from '@/components/motion/magnetic';
import { introDelay } from '@/components/motion/intro';
import { ease, RevealLines } from '@/components/motion/reveal';
import { Slideshow } from '@/components/motion/slideshow';
import { heroVideo, homePhotos, type HomeCopy } from '@/content/home';

/**
 * Homepage hero (Figma "01 Hero" 140:668 + "02 Highlights" 140:680).
 * A slow slideshow (or, later, a film) behind the headline; as the visitor
 * scrolls, the picture deepens and the words drift away. The three link
 * cards sit across the hero's edge and carry on into photographs.
 */
export function Hero({ copy }: { copy: HomeCopy['hero'] }) {
  const { copy: site } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // Entrances start as the intro fades, when it plays.
  const [wait] = useState(introDelay);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <>
      <section
        ref={ref}
        aria-labelledby="hero-title"
        className="relative flex h-[100svh] min-h-[36rem] flex-col overflow-hidden bg-navy text-cream md:min-h-[44rem] lg:h-[58.75rem] lg:max-h-[100svh] lg:min-h-[46rem]"
      >
        <motion.div
          className="absolute inset-0"
          style={{ scale: reduce ? 1 : mediaScale }}
        >
          <Slideshow
            slides={homePhotos.hero}
            video={heroVideo}
            controlsClassName="top-28 right-[var(--page-gutter)] xl:top-auto xl:bottom-[13.5rem]"
          />
          <div className="pointer-events-none absolute inset-0 z-[3] scrim-hero" />
          <motion.div
            className="pointer-events-none absolute inset-0 z-[3] bg-navy-deep"
            style={{ opacity: shade }}
          />
        </motion.div>

        <motion.div
          className="pointer-events-none relative z-10 flex flex-1 flex-col items-center justify-center px-5 pt-20 pb-40 text-center md:pb-48 lg:pb-52"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
        >
          <motion.p
            className="flex items-center gap-2 text-label"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: wait + 0.2, ease }}
          >
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-current"
            />
            {copy.eyebrow}
          </motion.p>
          <h1
            id="hero-title"
            className="mt-6 text-display max-md:text-[length:clamp(2.75rem,13.3vw,3.5rem)] md:mt-9"
          >
            <RevealLines
              lines={copy.title}
              italic={[1]}
              immediate
              delay={wait + 0.35}
              stagger={0.14}
            />
          </h1>
          <motion.div
            className="pointer-events-auto mt-8 flex flex-col items-center gap-3 sm:flex-row md:mt-9"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: wait + 0.85, ease }}
          >
            <Magnetic strength={0.25}>
              <Pill href="platform:assessment" variant="cream">
                {site.cta.assessment}
              </Pill>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Pill href="/how-it-works" variant="glass">
                {site.cta.howItWorks}
              </Pill>
            </Magnetic>
          </motion.div>
        </motion.div>
      </section>

      <Highlights cards={copy.cards} />
    </>
  );
}

function Highlights({ cards }: { cards: HomeCopy['hero']['cards'] }) {
  const [wait] = useState(introDelay);
  return (
    <section
      aria-label="Highlights"
      className="relative z-10 -mt-[11.25rem] pb-16 md:pb-[10rem]"
    >
      <motion.div
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 md:container-page md:gap-0 md:overflow-visible"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: wait + 1, ease }}
      >
        <div className="flex gap-3 md:grid md:w-full md:grid-cols-3 md:gap-0 md:overflow-hidden md:rounded-3xl">
          {cards.map((card, i) => {
            const photo = photos[card.photo];
            return (
              <SmartLink
                key={card.href}
                href={card.href}
                data-cursor="Explore"
                className="group relative flex w-[78vw] max-w-[22rem] shrink-0 snap-start flex-col overflow-hidden rounded-3xl bg-cream md:w-auto md:max-w-none md:rounded-none md:border-l md:border-line md:first:border-l-0"
              >
                <div className="flex h-[10rem] flex-col justify-between p-5 transition-colors duration-500 md:h-[11.25rem] md:p-6 group-hover-fine:bg-stone">
                  <span className="flex items-center justify-between text-label">
                    {card.label}
                    <span className="relative grid size-6 place-items-center overflow-hidden">
                      <ArrowUpRight className="transition-transform duration-500 ease-brand group-hover-fine:translate-x-4 group-hover-fine:-translate-y-4" />
                      <ArrowUpRight className="absolute -translate-x-4 translate-y-4 transition-transform duration-500 ease-brand group-hover-fine:translate-x-0 group-hover-fine:translate-y-0" />
                    </span>
                  </span>
                  <span className="text-card-title">
                    {card.title[0]}
                    <br />
                    {card.title[1]}
                  </span>
                </div>
                <div className="relative aspect-[400/420] overflow-hidden rounded-b-3xl md:rounded-none">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 768px) 33vw, 80vw"
                    quality={85}
                    placeholder="blur"
                    priority={i === 0}
                    className="object-cover transition-transform duration-[1.4s] ease-brand group-hover-fine:scale-[1.06]"
                  />
                </div>
              </SmartLink>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
