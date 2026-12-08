'use client';

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'motion/react';
import { useEffect, useState } from 'react';

/**
 * A soft companion to the mouse pointer (the pointer itself stays). It grows
 * over links and buttons, and over elements marked `data-cursor="Label"` it
 * becomes a small cream disc with that label (for example "View" over
 * photographs). Mouse and trackpad only; off with reduced motion.
 */
export function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !reduce.matches);
    update();
    fine.addEventListener('change', update);
    reduce.addEventListener('change', update);
    return () => {
      fine.removeEventListener('change', update);
      reduce.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as Element | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor]');
      setLabel(labelled?.dataset.cursor || null);
      setHovering(
        Boolean(target?.closest('a, button, [role="button"], summary, label')),
      );
      setDark(Boolean(target?.closest('.theme-navy, [data-cursor-dark]')));
    };
    const onLeave = () => setVisible(false);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = label ? 76 : hovering ? 44 : 10;
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100]"
      style={{ x: sx, y: sy }}
    >
      <motion.div
        className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: label
            ? 'rgba(238,232,224,0.94)'
            : hovering
              ? 'rgba(0,0,0,0)'
              : dark
                ? 'rgba(238,232,224,0.9)'
                : 'rgba(34,50,63,0.85)',
          borderColor:
            hovering && !label
              ? dark
                ? 'rgba(238,232,224,0.6)'
                : 'rgba(34,50,63,0.35)'
              : 'rgba(0,0,0,0)',
        }}
        style={{
          borderWidth: 1,
          borderStyle: 'solid',
          backdropFilter: label ? 'blur(6px)' : undefined,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        <AnimatePresence>
          {label ? (
            <motion.span
              key={label}
              className="col-start-1 row-start-1 max-w-[64px] text-center text-caption leading-[1.15] text-balance text-navy"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
