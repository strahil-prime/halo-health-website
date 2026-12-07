'use client';

import { useLenis } from 'lenis/react';
import { AnimatePresence, motion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const ease = [0.76, 0, 0.24, 1] as const;

/**
 * Page transition: on a link to another page of the site, a navy curtain
 * rises over the current page, the new page loads behind it, and the curtain
 * lifts away. Back/forward and reduced motion navigate without it.
 */
export function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [phase, setPhase] = useState<'idle' | 'cover' | 'reveal'>('idle');
  const target = useRef<string | null>(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const anchor = (event.target as Element | null)?.closest('a');
      if (!anchor || anchor.target || anchor.hasAttribute('download')) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page (hash links)
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      event.preventDefault();
      target.current = url.pathname + url.search + url.hash;
      setPhase('cover');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Never leave the curtain down if a navigation stalls.
  useEffect(() => {
    if (phase !== 'cover') return;
    const timer = window.setTimeout(() => setPhase('reveal'), 5000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // The new page has rendered: jump to its top (or anchor) and lift.
  useEffect(() => {
    if (phase !== 'cover' || target.current === null) return;
    if (pathname !== target.current.split(/[?#]/)[0]) return;
    const hash = target.current.split('#')[1];
    target.current = null;
    requestAnimationFrame(() => {
      const el = hash ? document.getElementById(hash) : null;
      if (lenis)
        lenis.scrollTo(el ?? 0, {
          immediate: true,
          force: true,
          offset: el ? -96 : 0,
        });
      else
        window.scrollTo(
          0,
          el ? el.getBoundingClientRect().top + window.scrollY - 96 : 0,
        );
      setPhase('reveal');
    });
  }, [pathname, phase, lenis]);

  return (
    <AnimatePresence>
      {phase === 'cover' ? (
        <motion.div
          key="curtain"
          aria-hidden="true"
          className="fixed inset-0 z-[90] grid place-items-center bg-navy"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.6, ease }}
          onAnimationComplete={() => {
            if (target.current) router.push(target.current, { scroll: false });
          }}
        >
          <motion.span
            className="block h-px w-24 origin-left bg-cream/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
