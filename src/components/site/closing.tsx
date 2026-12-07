'use client';

import Image from 'next/image';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { Pill } from '@/components/brand/pill';
import { useLocale } from '@/components/site/locale-provider';
import { Parallax } from '@/components/motion/parallax';
import { Reveal, RevealLines } from '@/components/motion/reveal';

/** Closing call to action over the lake photograph (Figma "11 Closing"). */
export function Closing() {
  const { copy } = useLocale();
  const c = copy.closing;
  const photo = photos.closing;
  return (
    <section
      aria-labelledby="closing-title"
      className="relative flex min-h-[38rem] items-end justify-center overflow-hidden px-4 pb-16 md:h-[50rem] md:items-center md:pb-0"
    >
      <Parallax amount={10}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="100vw"
          placeholder="blur"
          className="object-cover object-[70%_50%]"
        />
      </Parallax>
      <Reveal className="relative w-full max-w-[22.5rem] rounded-3xl bg-cream px-6 py-9 text-center text-navy shadow-[0_30px_80px_-40px_rgb(0_0_0/0.5)] md:max-w-[29rem] md:translate-y-14 md:px-10 md:py-11">
        <Eyebrow className="justify-center">{c.eyebrow}</Eyebrow>
        <h2
          id="closing-title"
          className="mt-4 text-[2rem] leading-[1.04] font-medium tracking-[-0.012em] md:text-[2.5rem]"
        >
          <RevealLines lines={c.title} className="font-display" />
        </h2>
        <p className="mx-auto mt-4 max-w-[20rem] text-label text-navy/80">
          {c.body}
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          <Pill href="platform:assessment" size="md">
            {copy.cta.assessment}
          </Pill>
          <Pill href="/contact" size="md" variant="outline">
            {copy.cta.talk}
          </Pill>
        </div>
      </Reveal>
    </section>
  );
}
