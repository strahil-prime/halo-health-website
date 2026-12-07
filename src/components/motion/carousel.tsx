'use client';

import { motion } from 'motion/react';
import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { useLocale } from '@/components/site/locale-provider';
import { cn } from '@/lib/utils';

/**
 * Swipe carousel for phones (Figma mobile homepage 141:892): native
 * scroll-snap so it feels like the OS, with pager dots and a "Swipe · 1/4"
 * counter. Slides peek at the edge so it is clear there is more.
 */
export function Carousel({
  children,
  label,
  className,
  slideClassName = 'w-[82vw] max-w-[22rem]',
  tone = 'dark',
}: {
  children: ReactNode;
  label: string;
  className?: string;
  slideClassName?: string;
  /** Colour of the pager: dark ink on light grounds, light on navy. */
  tone?: 'dark' | 'light';
}) {
  const { copy } = useLocale();
  const track = useRef<HTMLDivElement>(null);
  const slides = Children.toArray(children);
  const [index, setIndex] = useState(0);

  const onScroll = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    let best = 0;
    let dist = Infinity;
    items.forEach((item, i) => {
      const d = Math.abs(
        item.offsetLeft -
          el.offsetLeft -
          left -
          parseFloat(getComputedStyle(el).scrollPaddingLeft || '0'),
      );
      if (d < dist) {
        dist = d;
        best = i;
      }
    });
    setIndex(best);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [onScroll]);

  const go = (i: number) => {
    const el = track.current;
    const item = el?.children[i] as HTMLElement | undefined;
    if (!el || !item) return;
    el.scrollTo({
      left:
        item.offsetLeft -
        el.offsetLeft -
        parseFloat(getComputedStyle(el).scrollPaddingLeft || '0'),
      behavior: 'smooth',
    });
  };

  return (
    <div
      className={className}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        ref={track}
        className="-mx-[var(--page-gutter)] no-scrollbar flex snap-x snap-mandatory scroll-px-[var(--page-gutter)] gap-3 overflow-x-auto overscroll-x-contain px-[var(--page-gutter)]"
        data-lenis-prevent-horizontal
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription={copy.ui.slide}
            aria-label={`${i + 1} / ${slides.length}`}
            className={cn('shrink-0 snap-start', slideClassName)}
          >
            {slide}
          </div>
        ))}
      </div>
      <div
        className={cn(
          'mt-5 flex items-center justify-between text-caption',
          tone === 'light' ? 'text-cream/70' : 'text-muted-foreground',
        )}
      >
        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`${copy.ui.slide} ${i + 1}`}
              aria-current={i === index}
              className="grid h-6 place-items-center"
            >
              <motion.span
                className={cn(
                  'block h-1.5 rounded-full',
                  tone === 'light' ? 'bg-cream' : 'bg-navy',
                )}
                animate={{
                  width: i === index ? 22 : 6,
                  opacity: i === index ? 1 : 0.3,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            </button>
          ))}
        </div>
        <span aria-hidden="true" className="tabular-nums">
          {copy.ui.swipe} · {index + 1}/{slides.length}
        </span>
      </div>
    </div>
  );
}
