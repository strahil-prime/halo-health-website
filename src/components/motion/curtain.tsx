'use client';

import { useLenis } from 'lenis/react';
import { motion } from 'motion/react';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/logo';

const ease = [0.76, 0, 0.24, 1] as const;
const DEEP = '#18242e';

type Phase = 'idle' | 'cover' | 'reveal';

/**
 * Page transition, "spring water": a click drops into the page like a
 * stone into still water. Rings spread from the exact point, deep water
 * floods out from it and covers the page; the CADIEUX mark and the name of
 * the next page surface for a breath while it loads; then the water opens
 * from the centre in a widening ring and the new page appears beneath.
 * Back/forward, new tabs and reduced motion navigate without it.
 */
export function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const [phase, setPhase] = useState<Phase>('idle');
  const [origin, setOrigin] = useState({ x: 0, y: 0, r: 0 });
  const [label, setLabel] = useState('');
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
      const rect = anchor.getBoundingClientRect();
      // Keyboard "clicks" have no pointer position: start from the link.
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const r = Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) + 40;
      const text = (
        anchor.getAttribute('aria-label') ??
        anchor.textContent ??
        ''
      )
        .replace(/\s+/g, ' ')
        .trim();
      // Rolling button labels repeat their text; keep the first copy.
      const half = text.slice(0, text.length / 2);
      setLabel(
        half && text === half + half ? half : text.length > 42 ? '' : text,
      );
      setOrigin({ x, y, r });
      target.current = url.pathname + url.search + url.hash;
      router.prefetch(url.pathname);
      setPhase('cover');
    };
    // Capture phase: run before next/link's own handler, which skips
    // navigation once the event is default-prevented.
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router]);

  // Never leave the water up if a navigation stalls.
  useEffect(() => {
    if (phase !== 'cover') return;
    const timer = window.setTimeout(() => setPhase('reveal'), 5000);
    return () => window.clearTimeout(timer);
  }, [phase]);

  // The new page has rendered: jump to its top (or anchor) and open.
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
      // A short pause so the name is read and the new page settles.
      window.setTimeout(() => setPhase('reveal'), 260);
    });
  }, [pathname, phase, lenis]);

  if (phase === 'idle') return null;
  const { x, y, r } = origin;
  const covering = phase === 'cover';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-auto fixed inset-0 z-[90]"
    >
      {/* Rings that run ahead of the water. */}
      {[0, 1, 2].map((i) => (
        <motion.span
          key={`${phase}-${i}`}
          className="pointer-events-none absolute rounded-full border border-cream/50"
          style={
            covering
              ? {
                  left: x,
                  top: y,
                  width: 40,
                  height: 40,
                  marginLeft: -20,
                  marginTop: -20,
                }
              : {
                  left: '50%',
                  top: '50%',
                  width: 40,
                  height: 40,
                  marginLeft: -20,
                  marginTop: -20,
                }
          }
          initial={{ scale: 0, opacity: 0.9 }}
          animate={{ scale: (r / 20) * 1.1, opacity: 0 }}
          transition={{
            duration: 1.3,
            delay: i * 0.12,
            ease: [0.2, 0.7, 0.3, 1],
          }}
        />
      ))}

      <motion.div
        className="absolute inset-0 grid place-items-center overflow-hidden text-cream"
        style={{
          backgroundColor: DEEP,
          maskImage:
            'radial-gradient(circle at 50% 50%, transparent var(--hole), #000 calc(var(--hole) + 2px))',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 50%, transparent var(--hole), #000 calc(var(--hole) + 2px))',
        }}
        initial={
          {
            clipPath: `circle(0px at ${x}px ${y}px)`,
            '--hole': '0vmax',
          } as never
        }
        animate={
          (covering
            ? { clipPath: `circle(${r}px at ${x}px ${y}px)`, '--hole': '0vmax' }
            : {
                clipPath: `circle(${r}px at ${x}px ${y}px)`,
                '--hole': '120vmax',
              }) as never
        }
        transition={{ duration: covering ? 0.8 : 1.05, ease }}
        onAnimationComplete={() => {
          if (covering) {
            if (target.current) router.push(target.current, { scroll: false });
          } else setPhase('idle');
        }}
      >
        {/* Caustic light on the water. */}
        <motion.span
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(60% 50% at 30% 30%, rgb(95 115 128 / 0.35), transparent 70%), radial-gradient(50% 45% at 75% 70%, rgb(168 175 180 / 0.18), transparent 70%)',
          }}
          animate={{ scale: [1, 1.08], rotate: [0, 4] }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
        />
        <motion.div
          className="relative flex flex-col items-center gap-5"
          initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
          animate={
            covering
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: -14, filter: 'blur(8px)' }
          }
          transition={{
            duration: covering ? 0.7 : 0.45,
            delay: covering ? 0.35 : 0,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Logo className="h-5 w-auto text-cream/80" />
          {label ? (
            <span className="font-display text-[2rem] leading-none italic md:text-[2.75rem]">
              {label}
            </span>
          ) : null}
          <span className="relative mt-1 flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-mist/70" />
            <span className="relative size-2 rounded-full bg-mist" />
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
