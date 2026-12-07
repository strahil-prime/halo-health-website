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
import { programmes } from '@/content/programmes';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/programmes'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/programmes',
    'Programmes',
    'Physician-led programmes for metabolic health, heart health, sleep, and strength and mobility, shaped by what your assessment shows.',
  );
}

export default function ProgrammesPage() {
  return (
    <>
      <LocaleNotice />
      <PageHero
        eyebrow="Programmes"
        title={['Programmes shaped by', 'what your results show.']}
        body="Every programme begins with the Longevity Assessment. Your physician recommends only what is indicated, and one care team follows your progress."
        slides={[
          'thermal-towel',
          'prog-assessment',
          'prog-heart',
          'prog-sleep',
        ]}
        crumbs={[{ label: 'Programmes' }]}
        actions={[
          { label: 'Start your assessment', href: 'platform:assessment' },
          { label: 'How it works', href: '/how-it-works' },
        ]}
      />
      <Statement
        eyebrow="Our approach"
        text="No packages to choose from and no tests for the sake of it. You start with one assessment, and your physician recommends the programme your results point to."
      />
      <SplitFeature
        id="assessment"
        eyebrow="Where everyone starts"
        title={['Longevity Assessment', 'a clear picture first.']}
        body="A health questionnaire at home, then the measurements and tests your physician considers indicated. A physician reviews and signs every result, then explains it in plain language."
        bullets={[
          'Questionnaire at home, in your own time.',
          'Measurements and tests only where indicated.',
          'Results reviewed and signed by a physician.',
          'One personal plan, agreed together.',
        ]}
        photo="prog-assessment"
        action={{ label: 'Start your assessment', href: 'platform:assessment' }}
        className="theme-sand"
      />
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Four programmes"
            title={['Where your plan', 'may take you.']}
            body="Your physician recommends a programme only when your results indicate it. Many people follow more than one, as part of one plan."
          />
          <Cards
            className="mt-12 md:mt-16"
            columns={4}
            items={programmes.map((p) => ({
              title: p.name,
              body: p.line,
              href: `/programmes/${p.slug}`,
              photo: p.slides[0],
            }))}
          />
        </div>
      </section>
      <section className="theme-sand section-y">
        <div className="container-page grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHead
              eyebrow="Every programme"
              title={['What every', 'programme includes.']}
            />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <NumberedList
              items={[
                {
                  title: 'A physician who knows your results',
                  body: 'Your physician reviews and signs every result and leads your plan.',
                },
                {
                  title: 'A coach beside you',
                  body: 'Your coach turns the plan into a few small actions each day.',
                },
                {
                  title: 'A care navigator',
                  body: 'Books appointments, sends reminders and answers questions.',
                },
                {
                  title: 'Reviews at 6 and 12 months',
                  body: 'Indicated tests are repeated and your plan is updated with you.',
                },
              ]}
            />
          </div>
        </div>
      </section>
      <CtaBar
        className="section-t"
        text="Every programme begins with the assessment, and your physician recommends only what is indicated."
        action={{ label: 'Start your assessment', href: 'platform:assessment' }}
      />
      <Questions
        copy={{
          eyebrow: 'Questions',
          title: ['About', 'programmes.'],
          items: programmes[0]!.faq,
          action: 'Ask us anything',
          note: 'Something we have not covered? Write to us and a person will reply.',
        }}
      />
      <Closing />
    </>
  );
}
