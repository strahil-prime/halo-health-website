'use client';

import Image from 'next/image';
import { photos, type PhotoKey } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ArrowRight, ProgrammeGlyph } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { useLocale } from '@/components/site/locale-provider';
import {
  Reveal,
  RevealGroup,
  RevealItem,
  RevealLines,
} from '@/components/motion/reveal';
import type { HomeCopy } from '@/content/home';
import { cn } from '@/lib/utils';

type Item = HomeCopy['programmes']['items'][number];

const thumbs: PhotoKey[] = [
  'prog-assessment',
  'prog-metabolic',
  'prog-heart',
  'prog-sleep',
  'found-move',
];

/** Programmes (Figma "04 Programmes" 140:701): a 3×3 chequerboard. */
export function Programmes({ copy }: { copy: HomeCopy['programmes'] }) {
  const { copy: site } = useLocale();
  const [a, b, c, d, e] = copy.items as [Item, Item, Item, Item, Item];
  return (
    <section
      aria-labelledby="programmes-title"
      className="theme-sand section-y"
    >
      <div className="container-page">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 id="programmes-title" className="mt-5 text-h2 md:mt-6">
              <RevealLines lines={copy.title} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <Pill href="/programmes" variant="outline">
              {site.cta.allProgrammes}
            </Pill>
          </Reveal>
        </div>

        {/* Desktop and tablet: chequerboard */}
        <RevealGroup
          className="mt-14 hidden grid-cols-3 gap-[9px] md:grid"
          stagger={0.07}
        >
          <ProgrammeCard item={a} />
          <PhotoTile photo="prog-assessment" />
          <ProgrammeCard item={b} />
          <PhotoTile photo="prog-metabolic" />
          <ProgrammeCard item={c} />
          <PhotoTile photo="prog-heart" />
          <ProgrammeCard item={d} />
          <PhotoTile photo="prog-sleep" />
          <ProgrammeCard item={e} />
        </RevealGroup>

        {/* Phones: compact rows (Figma mobile 141:892) */}
        <RevealGroup
          as="ol"
          className="mt-10 grid gap-2.5 md:hidden"
          stagger={0.06}
        >
          {copy.items.map((item, i) => (
            <RevealItem as="li" key={item.href}>
              <SmartLink
                href={item.href}
                className="flex items-center gap-4 rounded-2xl bg-card p-2.5 pr-4 transition-transform active:scale-[0.98]"
              >
                <span className="relative size-[4.5rem] shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={photos[thumbs[i] ?? 'prog-assessment'].src}
                    alt=""
                    fill
                    sizes="72px"
                    placeholder="blur"
                    className="object-cover"
                  />
                </span>
                <span className="flex-1">
                  <span className="block text-caption text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="block text-title">{item.name}</span>
                  <span className="mt-0.5 block text-caption text-muted-foreground">
                    {item.line}
                  </span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-navy/20">
                  <ArrowRight className="size-3.5" />
                </span>
              </SmartLink>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal className="mt-[9px] flex flex-col gap-5 rounded-2xl bg-card p-5 md:flex-row md:items-center md:justify-between md:py-3.5 md:pr-3.5 md:pl-5">
          <p className="font-display text-[1.375rem] leading-[1.08] md:text-[1.75rem]">
            {copy.bar[0]}
            <br className="hidden md:block" /> {copy.bar[1]}
          </p>
          <Pill
            href="platform:assessment"
            size="md"
            className="self-start md:self-auto"
          >
            {site.cta.assessment}
          </Pill>
        </Reveal>
      </div>
    </section>
  );
}

function ProgrammeCard({ item }: { item: Item }) {
  const { copy } = useLocale();
  return (
    <RevealItem>
      <SmartLink
        href={item.href}
        data-cursor={copy.cta.explore}
        className="group relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-2xl bg-card px-6 text-center transition-[background-color] duration-700 ease-brand hover-fine:bg-[#f4f0ea]"
      >
        <ProgrammeGlyph
          name={item.icon}
          className="size-6 transition-transform duration-700 ease-brand group-hover-fine:-translate-y-1 [&_.glyph-path]:[stroke-dasharray:1] [&_.glyph-path]:[stroke-dashoffset:0] group-hover-fine:[&_.glyph-path]:animate-[glyph-draw_1.4s_var(--ease-out)]"
        />
        <span className="mt-5 max-w-[12rem] text-h3">{item.name}</span>
        <span className="mt-4 text-label">{item.line}</span>
        <span
          className={cn(
            'absolute bottom-7 flex translate-y-3 items-center gap-1.5 text-label opacity-0 transition-[opacity,transform] duration-500 ease-brand',
            'group-focus-visible:translate-y-0 group-focus-visible:opacity-100 group-hover-fine:translate-y-0 group-hover-fine:opacity-100',
          )}
        >
          {copy.cta.explore}
          <ArrowRight className="size-3.5" />
        </span>
      </SmartLink>
    </RevealItem>
  );
}

function PhotoTile({ photo }: { photo: PhotoKey }) {
  const p = photos[photo];
  return (
    <RevealItem className="relative aspect-square overflow-hidden rounded-2xl">
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes="(min-width: 1440px) 400px, 33vw"
        placeholder="blur"
        className="object-cover transition-transform duration-[1.6s] ease-brand hover-fine:scale-[1.05]"
      />
    </RevealItem>
  );
}
