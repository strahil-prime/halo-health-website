'use client';

import Image from 'next/image';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ArrowUpRight } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { Parallax } from '@/components/motion/parallax';
import {
  Reveal,
  RevealFrame,
  RevealGroup,
  RevealItem,
  RevealLines,
} from '@/components/motion/reveal';
import { useLocale } from '@/components/site/locale-provider';
import type { HomeCopy } from '@/content/home';

/** For organisations (Figma "09 Organisations"). */
export function Organisations({ copy }: { copy: HomeCopy['organisations'] }) {
  const { copy: site } = useLocale();
  const p = photos.organisations;
  return (
    <section aria-labelledby="orgs-title" className="section-y">
      <div className="container-page">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 id="orgs-title" className="mt-5 text-h2 md:mt-6">
              <RevealLines lines={copy.title} italic={[1]} />
            </h2>
          </div>
          <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
            <p className="text-label text-muted-foreground">{copy.body}</p>
            <Pill
              href="/organisations"
              variant="outline"
              size="md"
              className="mt-6"
            >
              {site.cta.explore}
            </Pill>
          </Reveal>
        </div>

        <RevealFrame className="mt-12 aspect-[4/3] rounded-3xl md:mt-16 md:aspect-[1200/460]">
          <Parallax amount={8} still>
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 1440px) 1200px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </Parallax>
        </RevealFrame>

        <RevealGroup
          className="mt-[9px] grid gap-[9px] md:grid-cols-3"
          stagger={0.1}
        >
          {copy.cards.map((card) => (
            <RevealItem key={card.name}>
              <SmartLink
                href={card.href}
                data-cursor={site.cta.explore}
                className="group relative flex h-full flex-col rounded-2xl bg-card p-6 transition-colors duration-700 ease-brand md:min-h-[17rem] md:p-8 hover-fine:bg-navy hover-fine:text-cream"
              >
                <span className="flex items-start justify-between">
                  <span className="font-display text-[2rem] leading-none italic">
                    {card.numeral}
                  </span>
                  <span className="grid size-9 place-items-center rounded-full border border-current/25 transition-colors duration-700 ease-brand group-hover-fine:bg-cream group-hover-fine:text-navy">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </span>
                <span className="mt-8 block text-card-title md:mt-auto">
                  {card.name}
                </span>
                <span className="mt-3 block text-label opacity-75">
                  {card.body}
                </span>
              </SmartLink>
            </RevealItem>
          ))}
        </RevealGroup>
        <Reveal>
          <p className="mt-6 text-caption text-muted-foreground">{copy.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
