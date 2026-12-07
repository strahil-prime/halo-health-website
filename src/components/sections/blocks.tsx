'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { photos, type PhotoKey } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ArrowUpRight, Check } from '@/components/brand/icons';
import { Pill, type PillVariants } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { Carousel } from '@/components/motion/carousel';
import { Parallax } from '@/components/motion/parallax';
import {
  Reveal,
  RevealFrame,
  RevealGroup,
  RevealItem,
  RevealLines,
  RevealRule,
  RevealWords,
} from '@/components/motion/reveal';
import { useLocale } from '@/components/site/locale-provider';
import { cn } from '@/lib/utils';
import { Breadcrumbs, type Crumb } from './breadcrumbs';

export interface Action {
  label: string;
  href: string;
  variant?: PillVariants['variant'];
}

/** Eyebrow + two-line serif title, with an optional aside and action. */
export function SectionHead({
  eyebrow,
  title,
  body,
  action,
  id,
  as: Heading = 'h2',
  className,
}: {
  eyebrow: string;
  title: readonly string[];
  body?: string;
  action?: Action;
  id?: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div className={cn('grid gap-7 md:grid-cols-12 md:items-end', className)}>
      <div className={body || action ? 'md:col-span-7' : 'md:col-span-12'}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading
          id={id}
          className={cn(
            'mt-5 md:mt-6',
            Heading === 'h1' ? 'text-display' : 'text-h2',
          )}
        >
          <RevealLines
            lines={title}
            italic={[1]}
            immediate={Heading === 'h1'}
          />
        </Heading>
      </div>
      {body || action ? (
        <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
          {body ? (
            <p className="text-label text-muted-foreground md:text-base">
              {body}
            </p>
          ) : null}
          {action ? (
            <Pill
              href={action.href}
              variant={action.variant ?? 'outline'}
              size="md"
              className="mt-6"
            >
              {action.label}
            </Pill>
          ) : null}
        </Reveal>
      ) : null}
    </div>
  );
}

/** Page head without a photograph (journal, contact, legal). */
export function PlainHead({
  eyebrow,
  title,
  body,
  crumbs,
  children,
  className,
}: {
  eyebrow: string;
  title: readonly string[];
  body?: string;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn('theme-sand pt-32 pb-14 md:pt-44 md:pb-20', className)}
    >
      <div className="container-page">
        {crumbs ? <Breadcrumbs items={crumbs} className="mb-8" /> : null}
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id="page-title" className="mt-5 text-display md:mt-7">
              <RevealLines lines={title} italic={[1]} immediate delay={0.15} />
            </h1>
          </div>
          {body ? (
            <Reveal immediate delay={0.45} className="md:col-span-4">
              <p className="text-body-l text-muted-foreground">{body}</p>
            </Reveal>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

/** A large statement, word by word. */
export function Statement({
  eyebrow,
  text,
  className,
  children,
}: {
  eyebrow?: string;
  text: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn('section-y', className)}>
      <div className="container-page grid gap-8 md:grid-cols-12">
        {eyebrow ? (
          <div className="md:col-span-3">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
        ) : null}
        <div
          className={
            eyebrow ? 'md:col-span-9' : 'md:col-span-10 md:col-start-2'
          }
        >
          <p className="text-statement text-balance">
            <RevealWords text={text} />
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}

/** Photograph beside text, with an optional tick list and action. */
export function SplitFeature({
  id,
  eyebrow,
  title,
  body,
  bullets,
  photo,
  flip = false,
  action,
  children,
  className,
  tall = false,
}: {
  id?: string;
  eyebrow?: string;
  title: readonly string[] | string;
  body?: string | string[];
  bullets?: string[];
  photo: PhotoKey;
  flip?: boolean;
  action?: Action;
  children?: ReactNode;
  className?: string;
  tall?: boolean;
}) {
  const p = photos[photo];
  const paragraphs = body ? (Array.isArray(body) ? body : [body]) : [];
  return (
    <section id={id} className={cn('scroll-mt-24 section-y', className)}>
      <div className="container-page grid items-center gap-10 md:grid-cols-12 md:gap-x-6">
        <RevealFrame
          from={flip ? 'right' : 'left'}
          className={cn(
            'group rounded-3xl md:col-span-6',
            tall ? 'aspect-[4/5]' : 'aspect-[4/3.4]',
            flip && 'md:col-start-7 md:row-start-1',
          )}
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            sizes="(min-width: 1440px) 600px, (min-width: 768px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover transition-transform duration-[1.8s] ease-brand group-hover-fine:scale-[1.04]"
          />
        </RevealFrame>
        <div
          className={cn(
            'md:col-span-5 md:row-start-1',
            flip ? 'md:col-start-1' : 'md:col-start-8',
          )}
        >
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <h2 className={cn('text-h3', eyebrow && 'mt-5')}>
            {typeof title === 'string' ? (
              <RevealLines lines={[title]} />
            ) : (
              <RevealLines lines={title} italic={[1]} />
            )}
          </h2>
          <Reveal delay={0.1}>
            {paragraphs.map((t) => (
              <p key={t} className="mt-5 text-body-l text-muted-foreground">
                {t}
              </p>
            ))}
          </Reveal>
          {bullets ? <Ticks items={bullets} className="mt-7" /> : null}
          {children}
          {action ? (
            <Reveal delay={0.2}>
              <Pill
                href={action.href}
                variant={action.variant ?? 'solid'}
                size="md"
                className="mt-8"
              >
                {action.label}
              </Pill>
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Ticks({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  return (
    <RevealGroup
      as="ul"
      className={cn('flex flex-col', className)}
      stagger={0.06}
    >
      {items.map((t) => (
        <RevealItem
          as="li"
          key={t}
          className="flex gap-3 border-t border-border py-3 text-label last:border-b"
        >
          <Check className="mt-1 size-3 shrink-0 text-taupe" />
          <span>{t}</span>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/** Numbered rows with hairlines (principles, steps, what happens next). */
export function NumberedList({
  items,
  className,
  columns = 1,
}: {
  items: { title: string; body: string; id?: string }[];
  className?: string;
  columns?: 1 | 2;
}) {
  return (
    <ol
      className={cn(
        'grid',
        columns === 2 && 'md:grid-cols-2 md:gap-x-12',
        className,
      )}
    >
      {items.map((item, i) => (
        <li key={item.title} id={item.id} className="group scroll-mt-24">
          <RevealRule delay={i * 0.05} />
          <Reveal className="grid grid-cols-[3rem_1fr] gap-x-4 py-7 md:grid-cols-[5rem_1fr] md:py-9">
            <span className="font-display text-[1.75rem] leading-none text-taupe italic md:text-[2.25rem]">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <span className="block text-title transition-transform duration-700 ease-brand group-hover-fine:translate-x-1.5">
                {item.title}
              </span>
              <span className="mt-2 block max-w-[38rem] text-label text-muted-foreground md:text-base">
                {item.body}
              </span>
            </span>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export interface CardItem {
  title: string;
  body?: string;
  kicker?: string;
  href?: string;
  photo?: PhotoKey;
  id?: string;
}

/** Cards with an optional photograph; a swipe carousel on phones. */
export function Cards({
  items,
  columns = 3,
  className,
  carousel = true,
  tone = 'card',
}: {
  items: CardItem[];
  columns?: 2 | 3 | 4;
  className?: string;
  carousel?: boolean;
  tone?: 'card' | 'plain';
}) {
  const grid = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  }[columns];
  return (
    <>
      <RevealGroup
        className={cn(
          'grid gap-[9px]',
          carousel ? 'hidden md:grid' : '',
          grid,
          className,
        )}
        stagger={0.08}
      >
        {items.map((item) => (
          <RevealItem key={item.title} className="h-full">
            <Card item={item} tone={tone} />
          </RevealItem>
        ))}
      </RevealGroup>
      {carousel ? (
        <Carousel
          label={items.map((i) => i.title).join(', ')}
          className={cn('md:hidden', className)}
        >
          {items.map((item) => (
            <Card key={item.title} item={item} tone={tone} />
          ))}
        </Carousel>
      ) : null}
    </>
  );
}

function Card({ item, tone }: { item: CardItem; tone: 'card' | 'plain' }) {
  const { copy } = useLocale();
  const inner = (
    <>
      {item.photo ? (
        <span className="relative block aspect-[4/3] overflow-hidden">
          <Image
            src={photos[item.photo].src}
            alt={item.href ? '' : photos[item.photo].alt}
            fill
            sizes="(min-width: 768px) 33vw, 82vw"
            placeholder="blur"
            className="object-cover transition-transform duration-[1.6s] ease-brand group-hover-fine:scale-[1.06]"
          />
        </span>
      ) : null}
      <span className="flex flex-1 flex-col p-6 md:p-7">
        {item.kicker ? (
          <span className="mb-6 font-display text-[1.75rem] leading-none text-taupe italic">
            {item.kicker}
          </span>
        ) : null}
        <span className="block text-card-title">{item.title}</span>
        {item.body ? (
          <span className="mt-3 block text-label text-muted-foreground">
            {item.body}
          </span>
        ) : null}
        {item.href ? (
          <span className="mt-auto flex items-center gap-2 pt-6 text-label">
            <span className="link-underline">{copy.cta.explore}</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-brand group-hover-fine:translate-x-0.5 group-hover-fine:-translate-y-0.5" />
          </span>
        ) : null}
      </span>
    </>
  );
  const cls = cn(
    'group flex h-full flex-col overflow-hidden rounded-2xl',
    tone === 'card' ? 'bg-card' : 'border border-border',
  );
  return item.href ? (
    <SmartLink
      id={item.id}
      href={item.href}
      data-cursor={copy.cta.explore}
      className={cn(
        cls,
        'scroll-mt-24 transition-shadow duration-700 hover-fine:shadow-[0_30px_60px_-40px_rgb(34_50_63/0.6)]',
      )}
    >
      {inner}
    </SmartLink>
  ) : (
    <div id={item.id} className={cn(cls, 'scroll-mt-24')}>
      {inner}
    </div>
  );
}

/** Wide photograph band with a slow parallax. */
export function PhotoBand({
  photo,
  className,
}: {
  photo: PhotoKey;
  className?: string;
}) {
  const p = photos[photo];
  return (
    <div className={cn('container-page', className)}>
      <RevealFrame className="aspect-[4/3] rounded-3xl md:aspect-[1200/460]">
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
    </div>
  );
}

/** Card-coloured bar with a line of text and an action (Figma "Bar/CTA"). */
export function CtaBar({
  text,
  action,
  className,
}: {
  text: string;
  action: Action;
  className?: string;
}) {
  return (
    <div className={cn('container-page', className)}>
      <Reveal className="flex flex-col gap-5 rounded-2xl bg-card p-6 md:flex-row md:items-center md:justify-between md:py-4 md:pr-4 md:pl-7">
        <p className="max-w-[40rem] font-display text-[1.375rem] leading-[1.1] md:text-[1.75rem]">
          {text}
        </p>
        <Pill
          href={action.href}
          variant={action.variant ?? 'solid'}
          size="md"
          className="self-start md:self-auto"
        >
          {action.label}
        </Pill>
      </Reveal>
    </div>
  );
}
