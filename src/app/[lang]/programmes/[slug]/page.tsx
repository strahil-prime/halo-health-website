import { notFound } from 'next/navigation';
import { Questions } from '@/components/home/questions';
import {
  Cards,
  CtaBar,
  NumberedList,
  SectionHead,
  SplitFeature,
  Statement,
  Ticks,
} from '@/components/sections/blocks';
import { PageHero } from '@/components/sections/page-hero';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { getProgramme, programmes } from '@/content/programmes';
import { asLocale, pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/programmes/[slug]'>) {
  const { lang, slug } = await params;
  const p = getProgramme(slug);
  if (!p) return {};
  return pageMetadata(asLocale(lang), `/programmes/${slug}`, p.name, p.intro);
}

export default async function ProgrammePage({
  params,
}: PageProps<'/[lang]/programmes/[slug]'>) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();
  const related = programmes.filter((x) => x.slug !== slug);
  return (
    <>
      <LocaleNotice />
      <PageHero
        eyebrow="Programme"
        title={p.title}
        body={p.intro}
        slides={p.slides}
        crumbs={[
          { label: 'Programmes', href: '/programmes' },
          { label: p.name },
        ]}
        actions={[
          { label: 'Start your assessment', href: 'platform:assessment' },
          { label: 'All programmes', href: '/programmes' },
        ]}
      />
      <Statement eyebrow={p.name} text={p.intro} />
      <section className="theme-sand section-y">
        <div className="container-page grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <SectionHead
              eyebrow="Who it is for"
              title={['It may suit you', 'if…']}
            />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Ticks items={p.forYou} />
            <p className="mt-6 text-caption text-muted-foreground">
              Your physician recommends this programme only when your assessment
              indicates it.
            </p>
          </div>
        </div>
      </section>
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="What it includes"
            title={['One plan,', 'one care team.']}
          />
          <Cards
            className="mt-12"
            columns={4}
            items={p.includes.map((i, n) => ({
              ...i,
              kicker: ['I', 'II', 'III', 'IV'][n],
            }))}
          />
        </div>
      </section>
      <SplitFeature
        eyebrow="Your path"
        title={['Step by step,', 'at your pace.']}
        photo={p.pathPhoto}
        tall
        className="theme-sand"
      >
        <NumberedList className="mt-8" items={p.path} />
      </SplitFeature>
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Your care team"
            title={['The people', 'beside you.']}
            action={{ label: 'Meet the team', href: '/care-team' }}
          />
          <Cards
            className="mt-12"
            items={[
              {
                title: 'Your physician',
                body: 'Reviews and signs every result and leads your plan.',
                photo: 'team-physician',
                href: '/care-team#physician',
              },
              {
                title: 'Your coach',
                body: 'Turns the plan into daily habits.',
                photo: 'team-coach',
                href: '/care-team#coach',
              },
              {
                title: 'Your care navigator',
                body: 'Books, reminds and answers.',
                photo: 'team-navigator',
                href: '/care-team#navigator',
              },
            ]}
          />
        </div>
      </section>
      <CtaBar
        text="Every programme begins with the assessment."
        action={{ label: 'Start your assessment', href: 'platform:assessment' }}
      />
      <Questions
        copy={{
          eyebrow: 'Questions',
          title: [`About ${p.name}`, 'in brief.'],
          items: p.faq,
          action: 'Ask us anything',
          note: 'Something we have not covered? Write to us and a person will reply.',
        }}
      />
      <section className="theme-sand section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Related"
            title={['Other', 'programmes.']}
            action={{ label: 'All programmes', href: '/programmes' }}
          />
          <Cards
            className="mt-12"
            items={related.map((r) => ({
              title: r.name,
              body: r.line,
              href: `/programmes/${r.slug}`,
              photo: r.slides[0],
            }))}
          />
        </div>
      </section>
      <Closing />
    </>
  );
}
