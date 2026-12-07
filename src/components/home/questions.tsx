'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';
import { Eyebrow } from '@/components/brand/eyebrow';
import { Plus } from '@/components/brand/icons';
import { Pill } from '@/components/brand/pill';
import {
  ease,
  Reveal,
  RevealGroup,
  RevealItem,
  RevealLines,
} from '@/components/motion/reveal';
import { cn } from '@/lib/utils';

export interface QuestionsCopy {
  eyebrow: string;
  title: readonly string[];
  items: { q: string; a: string }[];
  action: string;
  note: string;
}

/** Questions (Figma "10 Questions"): a calm accordion, one open at a time. */
export function Questions({
  copy,
  className,
}: {
  copy: QuestionsCopy;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section aria-labelledby="faq-title" className={cn('section-y', className)}>
      <div className="container-page grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="mt-5 text-h2 md:mt-6">
            <RevealLines lines={copy.title} italic={[1]} />
          </h2>
          <Reveal delay={0.2} className="mt-8 hidden md:block">
            <p className="max-w-[18rem] text-label text-muted-foreground">
              {copy.note}
            </p>
            <Pill href="/contact" variant="outline" size="md" className="mt-6">
              {copy.action}
            </Pill>
          </Reveal>
        </div>
        <RevealGroup
          as="ul"
          className="flex flex-col gap-2 md:col-span-7 md:col-start-6"
          stagger={0.07}
        >
          {copy.items.map((item, i) => (
            <RevealItem as="li" key={item.q}>
              <Faq
                item={item}
                open={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            </RevealItem>
          ))}
        </RevealGroup>
        <div className="md:hidden">
          <p className="text-label text-muted-foreground">{copy.note}</p>
          <Pill href="/contact" variant="outline" className="mt-6 w-full">
            {copy.action}
          </Pill>
        </div>
      </div>
    </section>
  );
}

function Faq({
  item,
  open,
  onToggle,
}: {
  item: { q: string; a: string };
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <div
      className={cn(
        'rounded-2xl bg-card transition-colors duration-500',
        open && 'bg-[#e9e3d9]',
      )}
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-7 md:py-6"
        >
          <span className="text-[1.125rem] leading-snug md:text-[1.25rem]">
            {item.q}
          </span>
          <motion.span
            aria-hidden="true"
            className={cn(
              'grid size-9 shrink-0 place-items-center rounded-full transition-colors duration-500',
              open
                ? 'bg-navy text-cream'
                : 'border border-navy/20 group-hover:bg-navy group-hover:text-cream',
            )}
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            <Plus className="size-3.5" />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            key="a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease }}
            className="overflow-hidden"
          >
            <motion.p
              className="max-w-[36rem] px-5 pb-6 text-body-l text-muted-foreground md:px-7 md:pb-7"
              initial={{ y: -8, filter: 'blur(4px)' }}
              animate={{ y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease }}
            >
              {item.a}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
