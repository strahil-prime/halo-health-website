'use client';

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos, type PhotoKey } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ProgrammeIcon } from '@/components/home/programme-icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { Reveal, RevealLines } from '@/components/motion/reveal';
import { useLocale } from '@/components/site/locale-provider';
import type { HomeCopy } from '@/content/home';
import { cn } from '@/lib/utils';

type Copy = HomeCopy['programmes'];
type Item = Copy['items'][number];

/**
 * 04 Programmes, "scroll stage" (Figma 159:2285, states and build spec
 * 161:2554). On desktop the section pins for about three screens: a film of
 * spring water grows from 62% to full-bleed under the headline while the four
 * programme cards and two depth photos drift past at their own speeds, then
 * the closing line and the assessment button take over the full-bleed film.
 * Phones and reduced motion get a still composition: film, then the cards.
 */

/** Scroll progress at which every layer sits where the Figma frame has it. */
/** 1 / 3.4: the stage pins exactly at its resting composition. */
const REST = 1 / 3.4;

interface Layer {
  /** A photo for depth layers; cards carry their programme instead. */
  photo: PhotoKey;
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
}

interface Layout {
  /** The frame the stage is drawn on, at the Settle state. */
  frame: { w: number; h: number };
  /** Film sizes at Enter, Settle and Drift; it then goes full-bleed. */
  film: [number, number][];
  /** Headline size in frame pixels. */
  headline: number;
  /**
   * Card size against its Figma size: 1 on desktop, where cards never grow
   * with the screen; smaller on phones, then scaled with the frame.
   */
  card: number;
  cards: Record<string, Spot>;
  depth: Layer[];
}

const ORDER = [
  '/programmes/heart-health',
  '/programmes/metabolic-health',
  '/programmes/sleep',
  '/programmes/strength-and-mobility',
];
/**
 * The four cards as drawn in Figma (185:4327, 185:4339, 185:4351, 185:4363):
 * true size in px, a blurred colour photo behind, and where the 140 × 140
 * icon sits on the card.
 */
interface CardSpec {
  w: number;
  h: number;
  bg: PhotoKey;
  icon: [x: number, y: number];
}
const CARD: Record<string, CardSpec> = {
  [ORDER[0]!]: { w: 300, h: 400, bg: 'prog-bg-heart', icon: [80, 100] },
  [ORDER[1]!]: { w: 320, h: 400, bg: 'prog-bg-metabolic', icon: [90, 100] },
  [ORDER[2]!]: { w: 300, h: 400, bg: 'prog-bg-sleep', icon: [80, 100] },
  [ORDER[3]!]: { w: 320, h: 420, bg: 'prog-bg-strength', icon: [90, 110] },
};

/** A card's place on the frame: its centre, and its drift speed. */
interface Spot {
  cx: number;
  cy: number;
  speed: number;
}

const layer = (
  photo: PhotoKey,
  x: number,
  y: number,
  w: number,
  h: number,
  speed: number,
): Layer => ({ photo, x, y, w, h, speed });

/** Desktop: the Figma Settle state (1440 × 900, 161:2595). */
const desktop: Layout = {
  frame: { w: 1440, h: 900 },
  film: [
    [546, 360],
    [880, 580],
    [1120, 700],
  ],
  headline: 140,
  card: 1,
  cards: {
    [ORDER[0]!]: { cx: 256, cy: 130, speed: 1.35 },
    [ORDER[1]!]: { cx: 1244, cy: 140, speed: 1.15 },
    [ORDER[2]!]: { cx: 344, cy: 820, speed: 1.25 },
    [ORDER[3]!]: { cx: 1160, cy: 850, speed: 1.45 },
  },
  depth: [
    layer('focus-portrait', 700, -150, 180, 260, 0.6),
    layer('battle-ropes', 594, 770, 220, 270, 0.7),
  ],
};

const PHONE_Y = 30;
const PHONE_GAP = 330;
const PHONE_SPEED = 1.7;

/**
 * Phones: the same story on a 390 × 780 portrait frame. The film is
 * portrait, the cards are smaller and alternate sides as they pass.
 */
const phone: Layout = {
  frame: { w: 390, h: 720 },
  film: [
    [200, 260],
    [320, 430],
    [360, 560],
  ],
  headline: 50,
  // One card at a time, alternating sides, evenly spaced: all at the same
  // speed, so the gaps between them hold through the whole scroll.
  card: 0.504,
  cards: {
    [ORDER[0]!]: { cx: 96, cy: PHONE_Y, speed: PHONE_SPEED },
    [ORDER[1]!]: { cx: 296, cy: PHONE_Y + PHONE_GAP, speed: PHONE_SPEED },
    [ORDER[2]!]: { cx: 96, cy: PHONE_Y + PHONE_GAP * 2, speed: PHONE_SPEED },
    [ORDER[3]!]: { cx: 296, cy: PHONE_Y + PHONE_GAP * 3, speed: PHONE_SPEED },
  },
  depth: [
    layer('focus-portrait', 236, -120, 96, 138, 0.6),
    layer('battle-ropes', 128, 700, 112, 138, 0.7),
  ],
};

export function Programmes({ copy }: { copy: Copy }) {
  const cards = ORDER.map((href) =>
    copy.items.find((i) => i.href === href),
  ).filter((i): i is Item => Boolean(i));
  return (
    <section
      aria-labelledby="programmes-title"
      className="theme-navy bg-navy-abyss"
    >
      <h2 id="programmes-title" className="sr-only">
        {copy.eyebrow}
      </h2>
      {/* With motion: the pinned stage, on every screen size */}
      <div className="hidden motion-safe:block">
        <Stage copy={copy} cards={cards} />
      </div>
      {/* Reduced motion: the still composition */}
      <div className="motion-safe:hidden">
        <Still copy={copy} cards={cards} />
      </div>
      <Footer copy={copy} />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Desktop stage                                                              */
/* -------------------------------------------------------------------------- */

/**
 * The stage's own size. It is 100svh tall, so it does not jump while the
 * iOS address bar slides in and out during the scroll.
 */
function useStageSize(ref: React.RefObject<HTMLDivElement | null>) {
  const [size, setSize] = useState({ w: 1440, h: 900 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      setSize((s) => (s.w === w && s.h === h ? s : { w, h }));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}

function Stage({ copy, cards }: { copy: Copy; cards: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { copy: site } = useLocale();
  const { w, h } = useStageSize(stage);
  // Each headline line stays whole: in longer languages the type shrinks to
  // fit the screen instead of breaking a line in two.
  const headline = useRef<HTMLSpanElement>(null);
  const [fit, setFit] = useState(1);
  // Portrait screens get the phone layout.
  const L = w / h < 0.85 ? phone : desktop;
  const FRAME = L.frame;
  const [f0, f1, f2] = L.film as [
    [number, number],
    [number, number],
    [number, number],
  ];
  const { scrollYProgress: p } = useScroll({
    target: ref,
    // From the moment the section enters, so the stage is already composed
    // (the Settle state) when it pins: no empty screen before the cards.
    offset: ['start end', 'end end'],
  });
  // Desktop: the frame is scaled to fit the screen and centred. Phones: it
  // fills the width, and the drift covers any spare height.
  const s = L === phone ? w / FRAME.w : Math.min(w / FRAME.w, h / FRAME.h);
  const ox = (w - FRAME.w * s) / 2;
  useEffect(() => {
    const el = headline.current;
    if (!el) return;
    const natural = el.offsetWidth / fit;
    const next = Math.min(1, (w * 0.92) / natural);
    if (Math.abs(next - fit) > 0.01) setFit(next);
  }, [w, h, s, fit, copy.stage.title]);
  const oy = (h - FRAME.h * s) / 2;

  // Film: 0.62 → 1 → 1.27 → full-bleed. The window is a full-screen layer
  // scaled to the film's size (a transform, so the compositor does the work
  // and nothing repaints while scrolling); the layers inside are scaled back
  // so the photo and shade keep their own proportions.
  const fw = useTransform(
    p,
    [0, REST, 0.7, 0.9],
    [f0[0] * s, f1[0] * s, f2[0] * s, w],
  );
  const fh = useTransform(
    p,
    [0, REST, 0.7, 0.9],
    [f0[1] * s, f1[1] * s, f2[1] * s, h],
  );
  const insetY = useTransform(fh, (v) => Math.max(0, (h - v) / 2));
  const radius = useTransform(p, [0.7, 0.9], [24, 0]);
  const sx = useTransform(fw, (v) => Math.max(v / w, 0.001));
  const sy = useTransform(fh, (v) => Math.max(v / h, 0.001));
  // A 24px corner on the film, written in the scaled layer's own units.
  // Changing it repaints the film, so it is only rewritten when the corner
  // on screen would drift by more than half a pixel: a few dozen repaints
  // across the whole stage instead of one every frame.
  const last = useRef({ rx: 0, ry: 0 });
  const corner = useTransform([radius, sx, sy], ([r, x, y]: number[]) => {
    const held = last.current;
    if (
      Math.abs(held.rx * x! - r!) > 0.5 ||
      Math.abs(held.ry * y! - r!) > 0.5
    ) {
      held.rx = r! / x!;
      held.ry = r! / y!;
    }
    return `${held.rx.toFixed(2)}px / ${held.ry.toFixed(2)}px`;
  });
  const unX = useTransform(sx, (v) => 1 / v);
  const unY = useTransform(sy, (v) => 1 / v);
  // The picture is scaled with the window so it is framed like the design
  // (hands whole in the small film), reaching 1 at full-bleed.
  // The scaled layer must cover the window on both axes, or on screens
  // wider than the frame a band of bare background shows above and below.
  const filmZoom = useTransform(
    [fw, fh],
    ([a, b]: number[]) => Math.max(a! / w, b! / h) * 1.04,
  );
  const photoX = useTransform([filmZoom, sx], ([z, x]: number[]) => z! / x!);
  const photoY = useTransform([filmZoom, sy], ([z, y]: number[]) => z! / y!);
  // Eyebrow and caption ride the window's edges. Moved with transforms
  // (not top/bottom) so scrolling never triggers layout.
  const filmTop = insetY;
  const filmBottom = useTransform(insetY, (v) => -v);

  // Headline: rises 40px and fades in (10–30%), fades out (80–92%).
  const headOpacity = useTransform(p, [0.1, REST, 0.8, 0.92], [0, 1, 1, 0]);
  const headY = useTransform(p, [0.1, REST], [(L.headline / 3.5) * s, 0]);
  // Film chrome (eyebrow on the film, caption) and the closing line.
  const captionOpacity = useTransform(p, [0.15, REST, 0.72, 0.8], [0, 1, 1, 0]);
  const closingOpacity = useTransform(p, [0.86, 0.95], [0, 1]);
  const closingY = useTransform(p, [0.86, 0.95], [30, 0]);
  const closingEvents = useTransform(p, (v) => (v > 0.9 ? 'auto' : 'none'));

  return (
    <div ref={ref} className="relative h-[340vh]">
      <div
        ref={stage}
        className="sticky top-0 h-svh overflow-hidden bg-navy-abyss"
      >
        {/* Depth photos, behind the film */}
        {L.depth.map((layer) => (
          <Floating
            key={layer.photo}
            layer={layer}
            p={p}
            s={s}
            ox={ox}
            oy={oy}
            frameH={FRAME.h}
          >
            <Image
              src={photos[layer.photo].src}
              alt=""
              fill
              sizes="240px"
              placeholder="blur"
              className="rounded-[20px] object-cover"
            />
          </Floating>
        ))}

        {/* Film */}
        <motion.div
          className="absolute inset-0 overflow-hidden will-change-transform"
          style={{ scaleX: sx, scaleY: sy, borderRadius: corner }}
        >
          <motion.div
            className="absolute inset-0 will-change-transform"
            style={{ scaleX: photoX, scaleY: photoY }}
          >
            <Image
              src={photos['cupped-hands'].src}
              alt={photos['cupped-hands'].alt}
              fill
              sizes="100vw"
              placeholder="blur"
              className="object-cover motion-safe:animate-[film-drift_14s_ease-in-out_infinite_alternate]"
            />
          </motion.div>
          <motion.div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_36_48/0.45)_0%,rgb(23_36_48/0.3)_45%,rgb(23_36_48/0.7)_100%)] will-change-transform"
            style={{ scaleX: unX, scaleY: unY }}
          />
        </motion.div>

        {/* Film chrome, kept outside the scaled window so text never scales */}
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute inset-x-0 top-0 flex justify-center pt-8 will-change-transform"
            style={{ y: filmTop }}
          >
            <Eyebrow className="text-cream">{copy.eyebrow}</Eyebrow>
          </motion.div>
          <motion.p
            className="absolute inset-x-0 bottom-0 mx-auto max-w-[min(30rem,80vw)] pb-6 text-center text-caption text-balance text-cream/85 will-change-transform"
            style={{ y: filmBottom, opacity: captionOpacity }}
          >
            {copy.stage.caption}
          </motion.p>
          {/* Closing line on the full-bleed film */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
            style={{
              opacity: closingOpacity,
              y: closingY,
              pointerEvents: closingEvents,
            }}
          >
            <p className="font-display text-[clamp(2.125rem,8.5vw,6.75rem)] leading-[0.94] tracking-[-0.015em] text-cream">
              <span className="block text-balance">
                {copy.stage.closing[0]}
              </span>
              <span className="block text-balance">
                {copy.stage.closing[1]}
              </span>
            </p>
            <Pill href="platform:assessment" variant="cream" className="mt-10">
              {site.cta.assessment}
            </Pill>
          </motion.div>
        </div>

        {/* Headline over the film */}
        <motion.p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display leading-[0.92] tracking-[-0.02em] text-cream"
          style={{
            opacity: headOpacity,
            y: headY,
            fontSize: `${L.headline * s * fit}px`,
          }}
        >
          <span ref={headline} className="inline-block whitespace-nowrap">
            <span className="block">{copy.stage.title[0]}</span>
            <span className="block">{copy.stage.title[1]}</span>
          </span>
        </motion.p>
        <span className="sr-only">
          {copy.stage.title[0]} {copy.stage.title[1]}
        </span>

        {/* Programme cards, in front */}
        {cards.map((item, i) => {
          const spot = L.cards[item.href];
          const spec = CARD[item.href];
          if (!spot || !spec) return null;
          // Desktop cards keep their Figma size; only short laptop screens
          // shrink them a little so they still fit around the film.
          const k = L === phone ? L.card * s : Math.max(0.8, Math.min(1, s));
          const cw = spec.w * k;
          const ch = spec.h * k;
          return (
            <Floating
              frameH={FRAME.h}
              key={item.href}
              layer={{
                photo: spec.bg,
                x: spot.cx - cw / 2 / s,
                y: spot.cy - ch / 2 / s,
                w: cw / s,
                h: ch / s,
                speed: spot.speed,
              }}
              p={p}
              s={s}
              ox={ox}
              oy={oy}
              front
            >
              <ProgrammeCard item={item} index={i} copy={copy} />
            </Floating>
          );
        })}
      </div>
    </div>
  );
}

/** A layer that drifts upward at its own speed, sized to the stage scale. */
function Floating({
  layer,
  p,
  s,
  ox,
  oy,
  front,
  frameH,
  children,
}: {
  layer: Layer;
  p: MotionValue<number>;
  s: number;
  ox: number;
  oy: number;
  front?: boolean;
  frameH: number;
  children: React.ReactNode;
}) {
  // translateY runs from +60% to −120% of the frame height times the speed,
  // and is zero at REST so the Settle state matches the design exactly.
  const travel = frameH * s * 1.8 * layer.speed;
  const y = useTransform(p, [0, 1], [travel * REST, -travel * (1 - REST)]);
  return (
    <motion.div
      className={cn('absolute will-change-transform', front ? 'z-10' : 'z-0')}
      style={{
        left: ox + layer.x * s,
        top: oy + layer.y * s,
        width: layer.w * s,
        height: layer.h * s,
        y,
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Card                                                                       */
/* -------------------------------------------------------------------------- */

function ProgrammeCard({
  item,
  index,
  copy,
  className,
}: {
  item: Item;
  index: number;
  copy: Copy;
  className?: string;
}) {
  const spec = CARD[item.href] ?? CARD[ORDER[0]!]!;
  const [ix, iy] = spec.icon;
  return (
    // The card is laid out in em at its Figma size (16px type on its own
    // width), so at any size it keeps the design's proportions exactly.
    <div className={cn('@container size-full', className)}>
      <SmartLink
        href={item.href}
        data-cursor={copy.stage.view}
        className="group relative flex size-full flex-col justify-between overflow-hidden rounded-[1.5em] bg-card-ink p-[1.5em] text-cream outline-offset-4"
        style={{ fontSize: `${(16 / spec.w) * 100}cqw` }}
      >
        <Image
          src={photos[spec.bg].src}
          alt=""
          fill
          sizes="(max-width: 767px) 240px, 320px"
          placeholder="blur"
          className="object-cover"
        />
        <ProgrammeIcon
          href={item.href}
          className="absolute transition-transform duration-[1.2s] ease-brand group-hover:scale-[1.06]"
          style={{
            left: `${(ix / spec.w) * 100}%`,
            top: `${(iy / spec.h) * 100}%`,
            width: `${(140 / spec.w) * 100}%`,
          }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_36_48/0.28)_0%,rgb(23_36_48/0)_35%,rgb(23_36_48/0.05)_55%,rgb(23_36_48/0.86)_100%)]"
        />
        <span className="relative flex items-start justify-between leading-[1.2] font-medium tracking-[0.12em]">
          <span className="text-[0.75em]">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-[0.6875em] uppercase">{copy.stage.card}</span>
        </span>
        <span className="relative flex flex-col gap-[0.5em]">
          <span className="font-display text-[2em] leading-[1.04] font-medium tracking-[-0.005em]">
            {item.name}
          </span>
          <span className="text-[max(12px,0.875em)] leading-[1.55]">
            {item.line}
          </span>
          <span className="flex items-center gap-[0.5em] pt-[0.5em] text-[max(12px,0.875em)] leading-[1.2] font-medium">
            <span>{copy.stage.explore}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-500 ease-brand group-hover:translate-x-1"
            >
              →
            </span>
          </span>
        </span>
      </SmartLink>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Still composition: phones, tablets, reduced motion                         */
/* -------------------------------------------------------------------------- */

function Still({ copy, cards }: { copy: Copy; cards: Item[] }) {
  return (
    <div className="bg-navy-abyss pt-16 pb-4 md:pt-24">
      <div className="container-page">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[24px] md:aspect-[16/10]">
          <Image
            src={photos['cupped-hands'].src}
            alt={photos['cupped-hands'].alt}
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover motion-safe:animate-[film-drift_14s_ease-in-out_infinite_alternate]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(23_36_48/0.45)_0%,rgb(23_36_48/0.3)_45%,rgb(23_36_48/0.7)_100%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-between px-5 py-6 text-center text-cream md:py-9">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <p className="font-display text-[clamp(2.5rem,10vw,7rem)] leading-[0.92] tracking-[-0.02em] text-balance">
              <RevealLines lines={copy.stage.title} />
            </p>
            <p className="max-w-[18rem] text-caption text-cream/85 md:max-w-none">
              {copy.stage.caption}
            </p>
          </div>
        </Reveal>
        <ul className="mt-4 grid grid-cols-2 gap-3 md:mt-6 md:gap-5 lg:grid-cols-4">
          {cards.map((item, i) => (
            <li key={item.href} className={cn(i % 2 === 1 && 'mt-10 md:mt-16')}>
              <Reveal
                delay={0.08 * i}
                style={{
                  aspectRatio: `${CARD[item.href]?.w ?? 3} / ${CARD[item.href]?.h ?? 4}`,
                }}
              >
                <ProgrammeCard item={item} index={i} copy={copy} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Footer row                                                                 */
/* -------------------------------------------------------------------------- */

function Footer({ copy }: { copy: Copy }) {
  const { copy: site } = useLocale();
  return (
    <div className="bg-navy-abyss pb-24 md:pb-36">
      <div className="container-page">
        <div className="border-t border-navy-line pt-10 md:pt-14">
          <Reveal className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-[1.5rem] leading-[1.08] font-medium tracking-[-0.005em] md:text-[1.75rem]">
              {copy.bar[0]}
              <br className="hidden md:block" /> {copy.bar[1]}
            </p>
            <div className="flex flex-wrap gap-3">
              <Pill href="/programmes" variant="outline">
                {site.cta.allProgrammes}
              </Pill>
              <Pill href="platform:assessment" variant="cream">
                {site.cta.assessment}
              </Pill>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
