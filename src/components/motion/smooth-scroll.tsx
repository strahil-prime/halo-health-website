'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useSyncExternalStore, type ReactNode } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

const reduceQuery = '(prefers-reduced-motion: reduce)';

function useReducedMotionPreference() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(reduceQuery);
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => window.matchMedia(reduceQuery).matches,
    () => false,
  );
}

/**
 * Smooth scrolling (Lenis), with ScrollTrigger kept in step. Turned off for
 * visitors who reduce motion: they get the browser's native scroll.
 *
 * To pause it (for example behind a modal), call `useLenis()` from
 * `lenis/react` and use `lenis.stop()` / `lenis.start()`.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotionPreference();
  if (reduce) return children;

  // Lenis runs its own animation frame loop (autoRaf). An earlier version
  // drove it from GSAP's ticker from a parent effect, which could run before
  // Lenis existed: Lenis then swallowed wheel events and never moved the page
  // (seen in Safari, reproducible in Chromium).
  return (
    <ReactLenis root options={{ autoRaf: true, lerp: 0.1, anchors: true }}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
}

/** Keeps GSAP ScrollTrigger in step with Lenis. */
function ScrollTriggerSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}
