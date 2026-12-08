'use client';

import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
} from 'motion/react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { photos } from '@/assets/photos';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { useLocale } from '@/components/site/locale-provider';
import { ease, RevealWords } from '@/components/motion/reveal';
import type { HelixInput } from '@/components/three/helix-scene';
import type { HomeCopy } from '@/content/home';
import { useMotionBudget } from '@/hooks/use-motion-budget';
import { cn } from '@/lib/utils';

// Three.js stays out of the page bundle: this chunk downloads only when the
// section is about one screen away, and only on capable devices.
const HelixScene = dynamic(() => import('@/components/three/helix-scene'), {
  ssr: false,
});

const DEEP = '#18242e';

/**
 * Mission (Figma "03 Mission" 140:685). At rest it is the still photograph
 * of a glass helix over water. When the pointer enters (or, on phones, when
 * the section settles on screen) the water darkens to deep navy, the words
 * turn to cream and the photograph hands over to a live glass helix that
 * idles, leans toward the pointer with a weighted feel and spins when
 * clicked. Reduced motion, weak devices and no WebGL keep the photograph.
 */
export function Mission({ copy }: { copy: HomeCopy['mission'] }) {
  const { copy: site } = useLocale();
  const budget = useMotionBudget();
  const capable = budget === 'full';
  const ref = useRef<HTMLElement>(null);
  const input = useRef<HelixInput>({
    pointer: { x: 0, y: 0 },
    spin: 0,
    impulse: 0,
  });
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [settled, setSettled] = useState(false);
  const [touch, setTouch] = useState(false);
  const [ready, setReady] = useState(false);
  const [lingering, setLingering] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia('(hover: none), (pointer: coarse)');
    const update = () => setTouch(coarse.matches);
    update();
    coarse.addEventListener('change', update);
    return () => coarse.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !capable) return;
    const nearby = new IntersectionObserver(
      ([e]) => e?.isIntersecting && setNear(true),
      {
        rootMargin: '120% 0px',
      },
    );
    const visible = new IntersectionObserver(([e]) =>
      setOnScreen(Boolean(e?.isIntersecting)),
    );
    const centred = new IntersectionObserver(
      ([e]) => setSettled(Boolean(e?.isIntersecting)),
      { rootMargin: '-30% 0px -30% 0px' },
    );
    nearby.observe(el);
    visible.observe(el);
    centred.observe(el);
    return () => {
      nearby.disconnect();
      visible.disconnect();
      centred.disconnect();
    };
  }, [capable]);

  // Phones: the scroll turns the helix.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    input.current.spin = touch ? v * Math.PI * 2.2 : 0;
  });

  const active = capable && ready && (touch ? settled : hovering);

  // Keep rendering for a moment after leaving so the fade-out stays smooth.
  if (active && !lingering) setLingering(true);
  useEffect(() => {
    if (active) return;
    const timer = window.setTimeout(() => setLingering(false), 1400);
    return () => window.clearTimeout(timer);
  }, [active]);

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    input.current.pointer.x =
      ((event.clientX - rect.left) / rect.width) * 2 - 1;
    input.current.pointer.y =
      ((event.clientY - rect.top) / rect.height) * 2 - 1;
    if (event.pointerType === 'mouse') setHovering(true);
  };

  // Touch: a horizontal drag turns the helix (vertical stays a scroll).
  const drag = useRef<number | null>(null);
  const onTouchStart = (event: React.TouchEvent) => {
    drag.current = event.touches[0]?.clientX ?? null;
  };
  const onTouchMove = (event: React.TouchEvent) => {
    const x = event.touches[0]?.clientX;
    if (drag.current === null || x === undefined) return;
    input.current.impulse += (x - drag.current) * 0.02;
    drag.current = x;
  };

  const onReady = useCallback(() => setReady(true), []);
  const kick = () => {
    if (active) input.current.impulse += 4.5;
  };

  return (
    <section
      ref={ref}
      aria-labelledby="mission-title"
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        setHovering(false);
        input.current.pointer = { x: 0, y: 0 };
      }}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onClick={kick}
      data-cursor-dark={active ? '' : undefined}
      className={cn(
        'relative isolate flex min-h-[44rem] items-center overflow-hidden py-24 transition-colors duration-[900ms] ease-brand md:min-h-[54rem] lg:h-[54.2rem]',
        active ? 'text-cream' : 'text-navy',
      )}
      style={{ touchAction: 'pan-y' }}
    >
      {/* The still photograph */}
      <div
        className={cn(
          'absolute inset-0 -z-10 transition-opacity duration-[1100ms] ease-brand',
          active && 'opacity-0',
        )}
      >
        <Image
          src={photos['mission-helix'].src}
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(238_232_224/0.55),rgb(238_232_224/0.05)_70%)]" />
      </div>

      {/* Deep water and the live helix */}
      <div
        className={cn(
          'absolute inset-0 -z-20 transition-opacity duration-[900ms] ease-brand',
          active ? 'opacity-100' : 'opacity-0',
        )}
        style={{ backgroundColor: DEEP }}
      />
      {capable && near ? (
        <div
          className={cn(
            'absolute inset-0 -z-10 transition-opacity duration-[1300ms] ease-brand',
            active ? 'opacity-100' : 'opacity-0',
          )}
          // Fade the helix out at the section edges instead of cutting it.
          style={{
            maskImage:
              'linear-gradient(180deg, transparent 0, #000 7%, #000 88%, transparent 100%)',
          }}
          aria-hidden="true"
        >
          <HelixScene
            running={onScreen && (active || lingering || !ready)}
            input={input}
            onReady={onReady}
            background={DEEP}
          />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_50%_50%,rgb(24_36_46/0.72),transparent)]" />
        </div>
      ) : null}

      <div className="relative container-page flex flex-col items-center text-center">
        <p className="flex items-center gap-2 text-label">
          <span aria-hidden="true" className="size-1 rounded-full bg-current" />
          {copy.eyebrow}
        </p>
        <h2 id="mission-title" className="mt-7 max-w-[40rem] text-statement">
          <RevealWords text={copy.statement} stagger={0.018} />
        </h2>
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Pill
            href="platform:assessment"
            variant={active ? 'cream' : 'solid'}
            className="duration-[900ms]"
          >
            {site.cta.assessment}
          </Pill>
          <Pill href="/our-approach" variant="outline">
            {site.cta.ourApproach}
          </Pill>
        </div>
        <nav
          aria-label={copy.audienceLabel}
          className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:mt-14 md:gap-x-10"
        >
          <span className="w-full text-label opacity-75 md:w-auto">
            {copy.audienceLabel}
          </span>
          {copy.audiences.map((audience) => (
            <SmartLink
              key={audience.href}
              href={audience.href}
              className="link-underline text-body-l"
            >
              {audience.label}
            </SmartLink>
          ))}
        </nav>
      </div>

      <AnimatePresence>
        {active && !touch ? (
          <motion.p
            className="pointer-events-none absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full bg-[rgb(24_36_46/0.72)] px-3.5 py-2 text-caption text-cream/85 ring-1 ring-cream/10 backdrop-blur-md md:flex"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.6, delay: 0.4, ease }}
          >
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-mist/60" />
              <span className="relative size-2 rounded-full bg-mist" />
            </span>
            {copy.hint}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
