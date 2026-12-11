'use client';

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Pill } from '@/components/brand/pill';
import { useLocale } from '@/components/site/locale-provider';

/**
 * Phones only: once the hero is behind the visitor, a "Start your
 * assessment" bar rests at the bottom of the screen (Figma 143:2049). It
 * steps aside near the end of the page, where the closing card has the same
 * button.
 */
export function StickyCta() {
  const { copy } = useLocale();
  const { scrollY } = useScroll();
  const [shown, setShown] = useState(false);

  // Page height, read once and on resize: reading scrollHeight on every
  // scroll frame forced a layout in the middle of each frame.
  const pageHeight = useRef(0);
  useEffect(() => {
    const doc = document.documentElement;
    const read = () => (pageHeight.current = doc.scrollHeight);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, []);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const nearEnd =
      y + window.innerHeight > pageHeight.current - window.innerHeight * 1.6;
    setShown(y > window.innerHeight * 0.85 && !nearEnd);
  });

  return (
    <AnimatePresence>
      {shown ? (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-30 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] xl:hidden"
          initial={{ y: '120%' }}
          animate={{ y: 0 }}
          exit={{ y: '120%' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cream via-cream/80 to-transparent" />
          <Pill
            href="platform:assessment"
            className="relative w-full shadow-[0_12px_30px_-12px_rgb(34_50_63/0.6)]"
          >
            {copy.cta.assessment}
          </Pill>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
