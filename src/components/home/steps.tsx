'use client';

import { Eyebrow } from '@/components/brand/eyebrow';
import { Pill } from '@/components/brand/pill';
import {
  RevealGroup,
  RevealItem,
  RevealLines,
} from '@/components/motion/reveal';
import type { HomeCopy } from '@/content/home';

/** How it works (Figma "06 Steps"): four steps in a 2×2 grid of hairlines. */
export function Steps({
  copy,
  id = 'how-it-works',
}: {
  copy: HomeCopy['steps'];
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section-y">
      <div className="container-page">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 id={`${id}-title`} className="mt-5 text-h2 md:mt-6">
          <RevealLines lines={copy.title} italic={[1]} />
        </h2>
        <RevealGroup
          as="ol"
          className="mt-14 grid border-t border-border md:grid-cols-2"
          stagger={0.1}
        >
          {copy.items.map((step, i) => (
            <RevealItem
              as="li"
              key={step.name}
              className={
                'group relative flex flex-col border-b border-border py-9 md:min-h-[24rem] md:p-10 lg:p-12 ' +
                (i % 2 === 0 ? 'md:border-r md:pl-0' : 'md:pr-0')
              }
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-px w-full origin-left scale-x-0 bg-navy transition-transform duration-1000 ease-brand group-hover-fine:scale-x-100"
              />
              <p className="text-label text-muted-foreground">{step.tag}</p>
              <h3 className="mt-6 text-h3 transition-transform duration-700 ease-brand md:mt-10 group-hover-fine:translate-x-2">
                {step.name}
              </h3>
              <p className="mt-4 max-w-[30rem] text-body-l text-muted-foreground">
                {step.body}
              </p>
              <Pill
                href={step.href}
                variant="outline"
                size="md"
                className="mt-8 w-full md:mt-auto md:w-auto md:self-start"
              >
                {step.action}
              </Pill>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
