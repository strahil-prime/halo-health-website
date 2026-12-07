import { notFound } from 'next/navigation';
import { Questions } from '@/components/home/questions';
import {
  Cards,
  CtaBar,
  NumberedList,
  SectionHead,
  SplitFeature,
  Statement,
} from '@/components/sections/blocks';
import { PageHero } from '@/components/sections/page-hero';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { getSegment, segments } from '@/content/organisations';
import { asLocale, pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return segments.map((s) => ({ segment: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/organisations/[segment]'>) {
  const { lang, segment } = await params;
  const s = getSegment(segment);
  if (!s) return {};
  return pageMetadata(
    asLocale(lang),
    `/organisations/${s.slug}`,
    `For ${s.name.toLowerCase()}`,
    s.intro,
  );
}

export default async function SegmentPage({
  params,
}: PageProps<'/[lang]/organisations/[segment]'>) {
  const s = getSegment((await params).segment);
  if (!s) notFound();
  const others = segments.filter((x) => x.slug !== s.slug);
  return (
    <>
      <LocaleNotice />
      <PageHero
        eyebrow={`For ${s.name.toLowerCase()}`}
        title={s.title}
        body={s.intro}
        slides={s.slides}
        crumbs={[
          { label: 'Organisations', href: '/organisations' },
          { label: s.name },
        ]}
        actions={[
          { label: 'Talk to our team', href: '/contact' },
          { label: 'How it works', href: '/how-it-works' },
        ]}
      />
      <Statement eyebrow={s.name} text={s.statement} />
      <SplitFeature
        eyebrow="Included"
        title={s.included.title}
        body={s.included.body}
        bullets={s.included.bullets}
        photo={s.included.photo}
        className="theme-sand"
      />
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Why it works"
            title={['Good for people,', 'simple to run.']}
          />
          <Cards
            className="mt-12"
            items={s.benefits.map((b, i) => ({
              ...b,
              kicker: ['I', 'II', 'III'][i],
            }))}
          />
        </div>
      </section>
      <section className="theme-sand section-y">
        <div className="container-page grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHead
              eyebrow="Getting started"
              title={['Four steps', 'to launch.']}
            />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <NumberedList items={s.steps} />
          </div>
        </div>
      </section>
      <CtaBar
        className="section-t"
        text="Tell us about the people you look after."
        action={{ label: 'Talk to our team', href: '/contact' }}
      />
      <Questions
        copy={{
          eyebrow: 'Questions',
          title: [`For ${s.name.toLowerCase()},`, 'in brief.'],
          items: s.faq,
          action: 'Talk to our team',
          note: 'Something we have not covered? Write to us and a person will reply.',
        }}
      />
      <section className="theme-sand section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Also for"
            title={['Other', 'organisations.']}
            action={{ label: 'All organisations', href: '/organisations' }}
          />
          <Cards
            className="mt-12"
            columns={2}
            carousel={false}
            items={others.map((o) => ({
              title: o.name,
              body: o.intro,
              href: `/organisations/${o.slug}`,
              photo: o.slides[0],
            }))}
          />
        </div>
      </section>
      <Closing />
    </>
  );
}
