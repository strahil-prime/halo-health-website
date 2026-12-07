'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { Carousel } from '@/components/motion/carousel';
import {
  ease,
  Reveal,
  RevealFrame,
  RevealLines,
  RevealRule,
} from '@/components/motion/reveal';
import type { HomeCopy } from '@/content/home';
import { cn } from '@/lib/utils';

type Copy = HomeCopy['foundations'];
type Item = Copy['items'][number];

/**
 * Four foundations (Figma "05 Foundations"): alternating photograph and
 * text rows on desktop, a swipe carousel on phones. The last one, Restore,
 * hides a small surprise: rest on its photograph (or tap it) and a ring
 * breathes with you, four seconds in and six out.
 */
export function Foundations({ copy }: { copy: Copy }) {
  return (
    <section aria-labelledby="foundations-title" className="section-y">
      <div className="container-page">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 id="foundations-title" className="mt-5 text-h2 md:mt-6">
          <RevealLines lines={copy.title} italic={[1]} />
        </h2>

        <div className="mt-16 hidden flex-col gap-24 md:flex lg:gap-32">
          {copy.items.map((item, i) => (
            <Row
              key={item.number}
              item={item}
              labels={copy.labels}
              flip={i % 2 === 1}
              breathe={i === 3 ? copy.breathe : undefined}
            />
          ))}
        </div>

        <Carousel label={copy.eyebrow} className="mt-10 md:hidden">
          {copy.items.map((item, i) => (
            <article key={item.number}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image
                  src={photos[item.photo].src}
                  alt={photos[item.photo].alt}
                  fill
                  sizes="82vw"
                  placeholder="blur"
                  className="object-cover"
                />
                {i === 3 && <Breather copy={copy.breathe} />}
                <span className="absolute top-4 left-4 rounded-full bg-cream/85 px-2.5 py-1 text-caption backdrop-blur-sm">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-5 text-card-title">{item.name}</h3>
              <p className="mt-2 text-quote text-[1.25rem]">{item.quote}</p>
              <Facts item={item} labels={copy.labels} className="mt-5" />
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

function Row({
  item,
  labels,
  flip,
  breathe,
}: {
  item: Item;
  labels: Copy['labels'];
  flip: boolean;
  breathe?: Copy['breathe'];
}) {
  const p = photos[item.photo];
  return (
    <article className="grid grid-cols-12 items-center gap-x-6">
      <RevealFrame
        from={flip ? 'right' : 'left'}
        className={cn(
          'group col-span-6 aspect-[600/520] rounded-3xl',
          flip ? 'col-start-7 row-start-1' : 'col-start-1',
        )}
      >
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes="(min-width: 1440px) 600px, 50vw"
          placeholder="blur"
          className="object-cover transition-transform duration-[1.8s] ease-brand group-hover-fine:scale-[1.04]"
        />
        {breathe && <Breather copy={breathe} />}
      </RevealFrame>
      <div
        className={cn(
          'col-span-5 row-start-1',
          flip ? 'col-start-1' : 'col-start-8',
        )}
      >
        <Reveal>
          <p className="font-display text-[5rem] leading-none text-taupe/50 italic">
            {item.number}
          </p>
          <h3 className="mt-4 text-h3">{item.name}</h3>
          <p className="mt-5 text-quote">{item.quote}</p>
        </Reveal>
        <Facts item={item} labels={labels} className="mt-10" />
      </div>
    </article>
  );
}

function Facts({
  item,
  labels,
  className,
}: {
  item: Item;
  labels: Copy['labels'];
  className?: string;
}) {
  const rows: [string, string][] = [
    [labels.foundation, item.foundation],
    [labels.guide, item.guide],
    [labels.rhythm, item.rhythm],
  ];
  return (
    <dl className={cn('text-label', className)}>
      {rows.map(([k, v], i) => (
        <div key={k}>
          <RevealRule delay={i * 0.08} />
          <div className="flex justify-between gap-4 py-3">
            <dt className="text-muted-foreground">{k}</dt>
            <dd className="text-right">{v}</dd>
          </div>
        </div>
      ))}
      <RevealRule delay={0.24} />
    </dl>
  );
}

/**
 * The breathing ring. Desktop: shows while the pointer rests on the photo.
 * Touch: tap to start, tap again to stop. Reduced motion: hidden.
 */
function Breather({ copy }: { copy: Copy['breathe'] }) {
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState<'in' | 'out'>('in');

  useEffect(() => {
    if (!on) return;
    let t: ReturnType<typeof setTimeout>;
    const loop = (p: 'in' | 'out') => {
      t = setTimeout(
        () => {
          const next = p === 'in' ? 'out' : 'in';
          setPhase(next);
          loop(next);
        },
        p === 'in' ? 4000 : 6000,
      );
    };
    loop('in');
    return () => clearTimeout(t);
  }, [on]);

  if (reduce) return null;

  const toggle = (next: boolean) => {
    if (next) setPhase('in');
    setOn(next);
  };

  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={copy.hint}
      onPointerEnter={(e) => e.pointerType === 'mouse' && toggle(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && toggle(false)}
      onClick={(e) => {
        if ((e.nativeEvent as PointerEvent).pointerType !== 'mouse')
          toggle(!on);
      }}
      data-cursor={copy.hint}
      className="absolute inset-0 grid place-items-center focus-visible:outline-none"
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 bg-navy-deep"
        animate={{ opacity: on ? 0.42 : 0 }}
        transition={{ duration: 1.2, ease }}
      />
      <AnimatePresence>
        {on ? (
          <motion.span
            key="ring"
            aria-hidden="true"
            className="relative grid size-64 place-items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.9, ease }}
          >
            <motion.span
              className="absolute inset-0 rounded-full border border-cream/70 bg-cream/10 backdrop-blur-[3px]"
              animate={{ scale: phase === 'in' ? 1 : 0.5 }}
              transition={{
                duration: phase === 'in' ? 4 : 6,
                ease: 'easeInOut',
              }}
            />
            <motion.span
              className="absolute inset-[30%] rounded-full bg-cream/25"
              animate={{ scale: phase === 'in' ? 1.25 : 0.8 }}
              transition={{
                duration: phase === 'in' ? 4 : 6,
                ease: 'easeInOut',
              }}
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={phase}
                className="relative font-display text-[1.75rem] text-cream italic"
                initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
                transition={{ duration: 0.7, ease }}
              >
                {phase === 'in' ? copy.in : copy.out}
              </motion.span>
            </AnimatePresence>
          </motion.span>
        ) : (
          <motion.span
            key="hint"
            aria-hidden="true"
            className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-cream/85 px-3 py-1.5 text-caption text-navy backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-taupe/60" />
              <span className="relative size-2 rounded-full bg-taupe" />
            </span>
            {copy.hint}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
