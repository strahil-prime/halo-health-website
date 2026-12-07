'use client';

import { motion, type HTMLMotionProps } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const ease = [0.22, 1, 0.36, 1] as const;
export const inView = { once: true, margin: '0px 0px -12% 0px' } as const;

interface RevealProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  /** Distance to travel in px. */
  y?: number;
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean;
}

/** Fade-and-rise on scroll. The default entrance for blocks of content. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  immediate = false,
  ...props
}: RevealProps) {
  const target = { opacity: 1, y: 0, filter: 'blur(0px)' };
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: inView })}
      transition={{ duration: 0.95, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/** Children rise one after another. Wrap each child in `RevealItem`. */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delay = 0,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: 'div' | 'ul' | 'ol';
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={inView}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {children}
    </Component>
  );
}

export const itemVariants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
  shown: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.95, ease },
  },
};

export function RevealItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'li';
}) {
  const Component = motion[as];
  return (
    <Component className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}

/**
 * Headline reveal: each line rises out of a clipped row. Put it inside the
 * heading element. `em` lines are set in italic. Screen readers get the
 * plain sentence.
 */
export function RevealLines({
  lines,
  className,
  delay = 0,
  stagger = 0.1,
  immediate = false,
  italic = [],
}: {
  lines: readonly string[];
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  /** Indexes of lines set in italic. */
  italic?: number[];
}) {
  return (
    <span className={cn('block', className)}>
      <span className="sr-only">{lines.join(' ')}</span>
      <motion.span
        aria-hidden="true"
        className="block"
        initial="hidden"
        {...(immediate
          ? { animate: 'shown' }
          : { whileInView: 'shown', viewport: inView })}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {lines.map((line, i) => (
          <span
            key={line}
            className="-mx-[0.1em] -mb-[0.18em] block overflow-hidden px-[0.1em] pb-[0.18em] text-balance"
          >
            <motion.span
              className={cn(
                'block origin-bottom-left will-change-transform',
                italic.includes(i) && 'italic',
              )}
              variants={{
                hidden: { y: '115%', rotate: 2 },
                shown: { y: '0%', rotate: 0 },
              }}
              transition={{ duration: 1.2, ease }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Word by word: each word fades up from a soft blur, for statements and
 * quotes. Screen readers get the sentence once.
 */
export function RevealWords({
  text,
  className,
  delay = 0,
  stagger = 0.025,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const words = text.split(' ');
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="shown"
        viewport={inView}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            className="inline-block whitespace-pre"
            variants={{
              hidden: { opacity: 0, y: '0.35em', filter: 'blur(8px)' },
              shown: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }}
            transition={{ duration: 0.9, ease }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}

/** A hairline that draws itself from the left when it scrolls into view. */
export function RevealRule({
  className,
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      aria-hidden="true"
      className={cn('block h-px origin-left bg-border', className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={inView}
      transition={{ duration: 1.3, delay, ease }}
    />
  );
}

/**
 * Photograph reveal: the frame opens from a soft inset while the picture
 * settles from a slight zoom. Put a `fill` image inside.
 */
export function RevealFrame({
  children,
  className,
  delay = 0,
  from = 'bottom',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: 'bottom' | 'left' | 'right';
}) {
  const clip = {
    bottom: 'inset(14% 6% 0% 6% round 24px)',
    left: 'inset(0% 40% 0% 0% round 24px)',
    right: 'inset(0% 0% 0% 40% round 24px)',
  }[from];
  return (
    <motion.div
      className={cn('relative overflow-hidden', className)}
      initial={{ clipPath: clip, opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }}
      viewport={inView}
      transition={{ duration: 1.4, delay, ease }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={inView}
        transition={{ duration: 1.8, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
