'use client';

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';
import { photos, type PhotoKey } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { ease, RevealLines } from '@/components/motion/reveal';
import { Breadcrumbs, type Crumb } from './breadcrumbs';

/**
 * Care team hero (Figma 146:1637): three portraits that settle in one after
 * another, float gently and drift apart at different speeds on scroll.
 */
export function CollageHero({
  eyebrow,
  title,
  body,
  people,
  crumbs,
}: {
  eyebrow: string;
  title: readonly string[];
  body: string;
  people: { photo: PhotoKey; label: string }[];
  crumbs?: Crumb[];
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const speeds = [
    useTransform(scrollYProgress, [0, 1], [0, -60]),
    useTransform(scrollYProgress, [0, 1], [0, -140]),
    useTransform(scrollYProgress, [0, 1], [0, -90]),
  ];
  const offsets = ['md:mt-24', 'md:mt-0', 'md:mt-44'];
  return (
    <section
      ref={ref}
      aria-labelledby="page-title"
      className="theme-sand overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24"
    >
      <div className="container-page">
        {crumbs ? <Breadcrumbs items={crumbs} className="mb-8" /> : null}
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 id="page-title" className="mt-5 text-display md:mt-7">
          <RevealLines lines={title} italic={[1]} immediate delay={0.15} />
        </h1>
        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:pt-6">
            <motion.p
              className="max-w-[26rem] text-body-l text-muted-foreground"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease }}
            >
              {body}
            </motion.p>
          </div>
          <div className="grid grid-cols-3 gap-2.5 md:gap-4 lg:col-span-8 lg:-mt-24">
            {people.map((p, i) => (
              <motion.figure
                key={p.photo}
                className={offsets[i]}
                style={reduce ? undefined : { y: speeds[i] }}
                initial={{
                  opacity: 0,
                  y: 60,
                  clipPath: 'inset(20% 0% 0% 0% round 20px)',
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  clipPath: 'inset(0% 0% 0% 0% round 20px)',
                }}
                transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease }}
              >
                <div
                  className="relative aspect-[3/4.2] overflow-hidden rounded-2xl motion-safe:animate-[float-y_9s_ease-in-out_infinite]"
                  style={{ animationDelay: `${i * -3}s` }}
                >
                  <Image
                    src={photos[p.photo].src}
                    alt={photos[p.photo].alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 300px, 33vw"
                    placeholder="blur"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-caption text-muted-foreground">
                  {p.label}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
