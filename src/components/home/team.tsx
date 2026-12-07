'use client';

import Image from 'next/image';
import { photos } from '@/assets/photos';
import { Eyebrow } from '@/components/brand/eyebrow';
import { Pill } from '@/components/brand/pill';
import { Carousel } from '@/components/motion/carousel';
import {
  Reveal,
  RevealGroup,
  RevealItem,
  RevealLines,
} from '@/components/motion/reveal';
import { useLocale } from '@/components/site/locale-provider';
import type { HomeCopy } from '@/content/home';

type Member = HomeCopy['team']['members'][number];

/** Care team (Figma "08 Care team"): 3×2 grid with the intro card top centre. */
export function Team({ copy }: { copy: HomeCopy['team'] }) {
  const { copy: site } = useLocale();
  const [a, b, c, d, e] = copy.members as [
    Member,
    Member,
    Member,
    Member,
    Member,
  ];
  const intro = (
    <div className="flex h-full flex-col justify-between rounded-2xl bg-card p-7 lg:p-9">
      <div>
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2
          id="team-title"
          className="mt-5 text-h3 lg:text-[3rem] lg:leading-[1]"
        >
          <RevealLines lines={copy.title} italic={[1]} />
        </h2>
      </div>
      <div>
        <p className="mt-8 text-label text-muted-foreground">{copy.body}</p>
        <Pill href="/care-team" size="md" className="mt-6">
          {site.cta.meetTeam}
        </Pill>
      </div>
    </div>
  );
  return (
    <section aria-labelledby="team-title" className="theme-sand section-y">
      <div className="container-page">
        <RevealGroup
          className="hidden grid-cols-3 gap-[9px] md:grid"
          stagger={0.08}
        >
          <RevealItem>
            <MemberCard member={a} />
          </RevealItem>
          <RevealItem>{intro}</RevealItem>
          <RevealItem>
            <MemberCard member={b} />
          </RevealItem>
          {[c, d, e].map((m) => (
            <RevealItem key={m.name}>
              <MemberCard member={m} />
            </RevealItem>
          ))}
        </RevealGroup>

        <div className="md:hidden">
          <Reveal>
            <Eyebrow>{copy.eyebrow}</Eyebrow>
            <h2 className="mt-5 text-h2" aria-hidden="true">
              {copy.title[0]} <em>{copy.title[1]}</em>
            </h2>
            <p className="mt-4 text-label text-muted-foreground">{copy.body}</p>
          </Reveal>
          <Carousel
            label={copy.eyebrow}
            className="mt-8"
            slideClassName="w-[72vw] max-w-[20rem]"
          >
            {copy.members.map((m) => (
              <MemberCard key={m.name} member={m} />
            ))}
          </Carousel>
          <Pill href="/care-team" className="mt-8 w-full">
            {site.cta.meetTeam}
          </Pill>
        </div>
      </div>
    </section>
  );
}

function MemberCard({ member }: { member: Member }) {
  const p = photos[member.photo];
  return (
    <figure className="group relative aspect-[400/460] overflow-hidden rounded-2xl">
      <Image
        src={p.src}
        alt={p.alt}
        fill
        sizes="(min-width: 768px) 33vw, 72vw"
        placeholder="blur"
        className="object-cover transition-transform duration-[1.6s] ease-brand group-hover-fine:scale-[1.05]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-deep/50 to-transparent opacity-0 transition-opacity duration-700 group-hover-fine:opacity-100"
      />
      <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-cream/90 px-4 py-3 backdrop-blur-md transition-transform duration-700 ease-brand group-hover-fine:-translate-y-1">
        <span className="block text-label">{member.name}</span>
        <span className="block text-caption text-muted-foreground">
          {member.role}
        </span>
      </figcaption>
    </figure>
  );
}
