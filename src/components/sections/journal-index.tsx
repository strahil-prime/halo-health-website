'use client';

import { LayoutGroup, motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';
import { photos } from '@/assets/photos';
import { ArrowUpRight } from '@/components/brand/icons';
import { SmartLink } from '@/components/brand/smart-link';
import { ArticleCard } from '@/components/home/journal';
import { ease, Reveal } from '@/components/motion/reveal';
import { articles } from '@/content/journal';
import { cn } from '@/lib/utils';

/** Journal index: a featured article, then a filterable grid. */
export function JournalIndex() {
  const [featured, ...rest] = articles;
  const categories = [
    'All',
    ...Array.from(new Set(rest.map((a) => a.category))),
  ];
  const [filter, setFilter] = useState('All');
  const shown =
    filter === 'All' ? rest : rest.filter((a) => a.category === filter);
  if (!featured) return null;
  const p = photos[featured.photo];
  return (
    <section className="section-y pt-12 md:pt-16">
      <div className="container-page">
        <Reveal>
          <SmartLink
            href={`/journal/${featured.slug}`}
            data-cursor="Read"
            className="group grid overflow-hidden rounded-3xl bg-card md:grid-cols-12"
          >
            <span className="relative aspect-[4/3] overflow-hidden md:col-span-7 md:aspect-auto md:min-h-[32rem]">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority
                sizes="(min-width: 768px) 60vw, 100vw"
                placeholder="blur"
                className="object-cover transition-transform duration-[1.8s] ease-brand group-hover-fine:scale-[1.05]"
              />
            </span>
            <span className="flex flex-col p-6 md:col-span-5 md:p-10">
              <span className="flex items-center justify-between text-caption text-muted-foreground">
                <span>Featured · {featured.category}</span>
                <span>{featured.minutes} min</span>
              </span>
              <span className="mt-6 block text-h3 text-balance md:mt-10">
                {featured.title}
              </span>
              <span className="mt-4 block text-body-l text-muted-foreground">
                {featured.excerpt}
              </span>
              <span className="mt-auto flex items-center gap-2 pt-8 text-label">
                <span className="link-underline">Read article</span>
                <ArrowUpRight className="size-3.5 transition-transform duration-500 ease-brand group-hover-fine:translate-x-0.5 group-hover-fine:-translate-y-0.5" />
              </span>
            </span>
          </SmartLink>
        </Reveal>

        <LayoutGroup>
          <div
            role="group"
            aria-label="Filter by topic"
            className="-mx-[var(--page-gutter)] mt-14 no-scrollbar flex gap-2 overflow-x-auto px-[var(--page-gutter)] md:mt-20"
          >
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  'relative h-10 shrink-0 rounded-full border border-border px-4 text-label transition-colors duration-500',
                  filter === c ? 'text-cream' : 'hover-fine:border-navy',
                )}
              >
                {filter === c && (
                  <motion.span
                    layoutId="journal-filter"
                    className="absolute inset-0 rounded-full bg-navy"
                    transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <motion.ul
            layout
            className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {shown.map((a) => (
              <motion.li
                key={a.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease }}
              >
                <ArticleCard
                  article={a}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </motion.li>
            ))}
          </motion.ul>
        </LayoutGroup>
      </div>
    </section>
  );
}
