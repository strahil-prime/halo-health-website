import {
  NumberedList,
  PhotoBand,
  SectionHead,
  SplitFeature,
  Statement,
} from '@/components/sections/blocks';
import { PageHero } from '@/components/sections/page-hero';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/our-approach'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/our-approach',
    'Our approach',
    'Physician-led, evidence-based preventive care, built into the way you already live.',
  );
}

export default function OurApproachPage() {
  return (
    <>
      <LocaleNotice />
      <PageHero
        eyebrow="Our approach"
        title={['Prevention,', 'practised with care.']}
        body="Physician-led preventive health and longevity care, built into the way you already live: one plan, one care team, and your data stays yours."
        slides={[
          'thermal-towel',
          'stone-fountain',
          'travertine',
          'cupped-hands',
        ]}
        crumbs={[{ label: 'Our approach' }]}
        actions={[
          { label: 'Start your assessment', href: 'platform:assessment' },
          { label: 'How it works', href: '/how-it-works' },
        ]}
      />
      <Statement
        eyebrow="Why we exist"
        text="Most care begins when something goes wrong. We begin earlier, with a clear picture of your health and a plan you can keep, so the years ahead are lived well."
      />
      <section className="theme-sand section-y">
        <div className="container-page grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHead eyebrow="Principles" title={['What we', 'hold to.']} />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <NumberedList
              items={[
                {
                  title: 'Physician-led',
                  body: 'A physician reviews and signs every result. Software helps us organise information; it never makes clinical decisions.',
                },
                {
                  title: 'Only what is indicated',
                  body: 'We measure what is useful for you, not everything that can be measured.',
                },
                {
                  title: 'Built into everyday life',
                  body: 'Small, steady changes to how you eat, move, sleep and recover, planned around your week.',
                },
                {
                  title: 'Your data stays yours',
                  body: 'Organisations see anonymised, aggregate reports only. We never sell your data or use it for advertising.',
                },
                {
                  title: 'Plain language',
                  body: 'Clear explanations, no jargon, and time for your questions.',
                },
              ]}
            />
          </div>
        </div>
      </section>
      <SplitFeature
        eyebrow="Evidence"
        title={['Grounded in', 'lifestyle medicine.']}
        body={[
          'Our programmes draw on lifestyle medicine: nutrition, movement, sleep and recovery, guided by a physician and supported by a coach.',
          '[PLACEHOLDER: clinical governance and Medical Director details]',
        ]}
        photo="stone-fountain"
      />
      <PhotoBand photo="travertine" />
      <Statement text="Calm, careful and unhurried: care that makes room for the life you want to keep living." />
      <Closing />
    </>
  );
}
