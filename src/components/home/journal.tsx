'use client';

import Image from 'next/image';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ArrowUpRight } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { Carousel } from '@/components/motion/carousel';
import {
  Reveal,
  RevealGroup,
  RevealItem,
  RevealLines,
} from '@/components/motion/reveal';
import { useLocale } from '@/components/site/locale-provider';
import type { HomeCopy } from '@/content/home';
import { articles, type Article } from '@/content/journal';

/** Journal (Figma "07 Journal"): two featured notes. */
export function Journal({ copy }: { copy: HomeCopy['journal'] }) {
  const { copy: site } = useLocale();
  const featured = articles.slice(0, 2);
  return (
    <section aria-labelledby="journal-title" className="section-y">
      <div className="container-page">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 id="journal-title" className="mt-5 text-h2 md:mt-6">
              <RevealLines lines={copy.title} italic={[1]} />
            </h2>
          </div>
          <Reveal delay={0.2} className="hidden md:block">
            <Pill href="/journal" variant="outline">
              {site.cta.allArticles}
            </Pill>
          </Reveal>
        </div>

        <RevealGroup
          className="mt-14 hidden gap-6 md:grid lg:grid-cols-2"
          stagger={0.12}
        >
          {featured.map((a) => (
            <RevealItem key={a.slug}>
              <ArticleCard article={a} horizontal />
            </RevealItem>
          ))}
        </RevealGroup>

        <Carousel label={copy.eyebrow} className="mt-10 md:hidden">
          {articles.slice(0, 4).map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </Carousel>
        <Pill
          href="/journal"
          variant="outline"
          className="mt-8 w-full md:hidden"
        >
          {site.cta.allArticles}
        </Pill>
      </div>
    </section>
  );
}

export function ArticleCard({
  article,
  horizontal = false,
  sizes = '(min-width: 1024px) 300px, 82vw',
}: {
  article: Article;
  horizontal?: boolean;
  sizes?: string;
}) {
  const { copy } = useLocale();
  const p = photos[article.photo];
  return (
    <SmartLink
      href={`/journal/${article.slug}`}
      data-cursor={copy.cta.readArticle}
      className={
        horizontal
          ? 'group grid h-full grid-cols-2 overflow-hidden rounded-3xl bg-card'
          : 'group flex h-full flex-col overflow-hidden rounded-2xl bg-card'
      }
    >
      <span
        className={
          horizontal
            ? 'relative min-h-[22rem] overflow-hidden'
            : 'relative aspect-[4/3] overflow-hidden'
        }
      >
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          className="object-cover transition-transform duration-[1.6s] ease-brand group-hover-fine:scale-[1.06]"
        />
      </span>
      <span className="flex flex-1 flex-col p-5 md:p-7">
        <span className="flex items-center justify-between text-caption text-muted-foreground">
          <span>{article.category}</span>
          <span>{article.minutes} min</span>
        </span>
        <span className="mt-4 block text-title text-balance md:mt-6">
          {article.title}
        </span>
        <span className="mt-3 block text-label text-muted-foreground">
          {article.excerpt}
        </span>
        <span className="mt-auto flex items-center gap-2 pt-6 text-label">
          <span className="link-underline">{copy.cta.readArticle}</span>
          <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-brand group-hover-fine:translate-x-0.5 group-hover-fine:-translate-y-0.5" />
        </span>
      </span>
    </SmartLink>
  );
}
