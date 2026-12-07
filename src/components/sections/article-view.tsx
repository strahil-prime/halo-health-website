'use client';

import { motion, useScroll, useSpring } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ArrowLeft, Check } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import { SmartLink } from '@/components/brand/smart-link';
import { ArticleCard } from '@/components/home/journal';
import { Carousel } from '@/components/motion/carousel';
import { Reveal, RevealFrame, RevealLines } from '@/components/motion/reveal';
import { articles, type Article } from '@/content/journal';
import { Breadcrumbs } from './breadcrumbs';

/** Article (Figma 149:2300): reading progress, lead photo, calm column. */
export function ArticleView({ article }: { article: Article }) {
  const body = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: body,
    offset: ['start 60%', 'end 60%'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  const lead = photos[article.photo];
  const more = articles.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-taupe"
        style={{ scaleX: progress }}
      />
      <header className="theme-sand pt-32 pb-12 md:pt-44 md:pb-16">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { label: 'Journal', href: '/journal' },
              { label: article.category },
            ]}
            className="mb-8"
          />
          <div className="mx-auto max-w-[52rem] text-center">
            <Eyebrow className="justify-center">
              {article.category} · {article.minutes} min read
            </Eyebrow>
            <h1 id="page-title" className="mt-6 text-h2 text-balance">
              <RevealLines lines={[article.title]} immediate delay={0.1} />
            </h1>
            <Reveal immediate delay={0.4}>
              <p className="mx-auto mt-6 max-w-[36rem] text-body-l text-muted-foreground">
                {article.excerpt}
              </p>
              <p className="mt-6 text-caption text-muted-foreground">
                Reviewed by {article.reviewer} · {article.date}
              </p>
            </Reveal>
          </div>
        </div>
      </header>
      <div className="theme-sand pb-2">
        <div className="container-page">
          <RevealFrame className="aspect-[4/3] rounded-3xl md:aspect-[1200/560]">
            <Image
              src={lead.src}
              alt={lead.alt}
              fill
              priority
              sizes="(min-width: 1440px) 1200px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </RevealFrame>
        </div>
      </div>
      <div ref={body} className="section-y">
        <div className="container-page">
          <div className="mx-auto max-w-[40rem] text-[1.0625rem] leading-[1.7] md:text-[1.125rem]">
            {article.body.map((block, i) => {
              switch (block.type) {
                case 'p':
                  return (
                    <Reveal key={i} y={14}>
                      <p
                        className={
                          i === 0
                            ? 'font-display text-[1.5rem] leading-[1.35] md:text-[1.75rem]'
                            : 'mt-6 text-navy/85'
                        }
                      >
                        {block.text}
                      </p>
                    </Reveal>
                  );
                case 'h':
                  return (
                    <Reveal key={i} y={14}>
                      <h2 className="mt-14 text-title">{block.text}</h2>
                    </Reveal>
                  );
                case 'quote':
                  return (
                    <Reveal key={i}>
                      <blockquote className="my-12 border-l border-taupe pl-6 text-quote md:-mx-12 md:pl-10 md:text-[2.25rem]">
                        {block.text}
                      </blockquote>
                    </Reveal>
                  );
                case 'list':
                  return (
                    <ul key={i} className="mt-6 flex flex-col gap-3">
                      {block.items.map((t) => (
                        <li key={t} className="flex gap-3">
                          <Check className="mt-2 size-3 shrink-0 text-taupe" />
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  );
                case 'image': {
                  const p = photos[block.photo];
                  return (
                    <figure key={i} className="my-12 md:-mx-24">
                      <RevealFrame className="aspect-[3/2] rounded-2xl">
                        <Image
                          src={p.src}
                          alt={p.alt}
                          fill
                          sizes="(min-width: 768px) 832px, 100vw"
                          placeholder="blur"
                          className="object-cover"
                        />
                      </RevealFrame>
                      <figcaption className="mt-3 text-caption text-muted-foreground">
                        {block.caption}
                      </figcaption>
                    </figure>
                  );
                }
              }
            })}
            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
              <SmartLink
                href="/journal"
                className="group flex items-center gap-2 text-label"
              >
                <ArrowLeft className="size-3.5 transition-transform duration-500 group-hover:-translate-x-1" />
                All articles
              </SmartLink>
              <Pill href="platform:assessment" size="md">
                Start your assessment
              </Pill>
            </div>
          </div>
        </div>
      </div>
      <section className="theme-sand section-y">
        <div className="container-page">
          <Eyebrow>Keep reading</Eyebrow>
          <div className="mt-8 hidden gap-4 md:grid md:grid-cols-3">
            {more.map((a) => (
              <ArticleCard key={a.slug} article={a} sizes="33vw" />
            ))}
          </div>
          <Carousel label="Keep reading" className="mt-8 md:hidden">
            {more.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </Carousel>
        </div>
      </section>
    </article>
  );
}
