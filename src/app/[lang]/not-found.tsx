'use client';

import Image from 'next/image';
import { photos } from '@/assets/photos';
import { Pill } from '@/components/brand/pill';
import { RevealLines } from '@/components/motion/reveal';
import { useLocale } from '@/components/site/locale-provider';

export default function NotFound() {
  const { copy } = useLocale();
  const p = photos['blue-water'];
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-navy px-5 text-center text-cream">
      <Image
        src={p.src}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className="animate-[kenburns-b_20s_ease-out_both] object-cover opacity-70 motion-reduce:animate-none"
      />
      <div className="absolute inset-0 scrim-page" />
      <div className="relative max-w-[36rem]">
        <p className="font-display text-[7rem] leading-none italic opacity-60 md:text-[10rem]">
          404
        </p>
        <h1 className="mt-4 text-h2">
          <RevealLines lines={[copy.ui.notFoundTitle]} immediate />
        </h1>
        <p className="mt-5 text-body-l text-cream/85">{copy.ui.notFoundBody}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Pill href="/" variant="cream">
            {copy.ui.notFoundAction}
          </Pill>
          <Pill href="/contact" variant="glass">
            {copy.cta.talk}
          </Pill>
        </div>
      </div>
    </section>
  );
}
