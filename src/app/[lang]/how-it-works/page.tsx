import { Questions } from '@/components/home/questions';
import {
  CtaBar,
  NumberedList,
  SplitFeature,
  Statement,
} from '@/components/sections/blocks';
import { PageHero } from '@/components/sections/page-hero';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { home } from '@/content/home';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/how-it-works'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/how-it-works',
    'How it works',
    'Assess, understand, plan and live it: how CADIEUX works, one clear step at a time.',
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <LocaleNotice />
      <PageHero
        eyebrow="How it works"
        title={['A clear path,', 'one step at a time.']}
        body="From a questionnaire at home to a plan you can live with: four steps, one care team, and a physician who reviews every result."
        slides={[
          'hl-journal',
          'journal-assessment',
          'journal-walking',
          'hl-how-it-works',
        ]}
        crumbs={[{ label: 'How it works' }]}
        actions={[
          { label: 'Start your assessment', href: 'platform:assessment' },
          { label: 'Meet the team', href: '/care-team' },
        ]}
      />
      <Statement
        eyebrow="In short"
        text="You answer a few questions at home, a physician reviews what matters, and together you agree one plan. Your coach helps you live it, with reviews at 6 and 12 months."
      />
      <SplitFeature
        id="assess"
        eyebrow="01 · At home"
        title={['Assess', 'where you stand today.']}
        body="A health questionnaire first, at your own pace. Then the measurements and tests your physician considers indicated, booked at a partner clinic at a time that suits you."
        bullets={[
          'About 20 minutes, from home.',
          'Only indicated tests, explained first.',
          'Booked by your care navigator.',
        ]}
        photo="journal-assessment"
        action={{ label: 'Start your assessment', href: 'platform:assessment' }}
        className="theme-sand"
      />
      <SplitFeature
        id="understand"
        eyebrow="02 · Physician review"
        title={['Understand', 'what your results mean.']}
        body="A physician reviews and signs your results, then explains them in plain language: what is going well, what needs attention, and what, if anything, to do next."
        bullets={[
          'Every result signed by a physician.',
          'Plain language, no jargon.',
          'Time for your questions.',
        ]}
        photo="hl-how-it-works"
        flip
      />
      <SplitFeature
        id="plan"
        eyebrow="03 · One plan"
        title={['Plan', 'around your life.']}
        body="One personal plan across nutrition, movement, sleep and stress. It starts with what you already do and adds a few specific changes you agree with."
        bullets={[
          'Four foundations, one plan.',
          'Built around your week.',
          'Updated as you go.',
        ]}
        photo="found-nourish"
        className="theme-sand"
      />
      <SplitFeature
        id="live"
        eyebrow="04 · 6 and 12 months"
        title={['Live it,', 'with support.']}
        body="A few small actions each day, with your coach beside you. Your physician reviews your progress at 6 and 12 months, and sooner if something changes."
        bullets={[
          'Regular check-ins with your coach.',
          'Reviews at 6 and 12 months.',
          'One team that knows your story.',
        ]}
        photo="journal-walking"
        flip
        action={{
          label: 'Meet your coach',
          href: '/care-team#coach',
          variant: 'outline',
        }}
      />
      <SplitFeature
        id="safety"
        eyebrow="Safety"
        title={['Careful by', 'design.']}
        body="CADIEUX is preventive care, not an emergency service. If anything in your answers or results needs prompt attention, your physician will tell you and help you get the right care."
        photo="cupped-hands"
        className="theme-navy"
      >
        <NumberedList
          className="mt-8"
          items={[
            {
              title: 'Physician-led',
              body: 'Every clinical decision is made by a physician, never by software alone.',
            },
            {
              title: 'Your data stays yours',
              body: 'Organisations only ever see anonymised, aggregate reports.',
            },
            {
              title: 'In an emergency',
              body: 'Call your local emergency number.',
            },
          ]}
        />
      </SplitFeature>
      <CtaBar
        className="section-t"
        text="It starts with a questionnaire at home, in your own time."
        action={{ label: 'Start your assessment', href: 'platform:assessment' }}
      />
      <Questions copy={home.en.questions} />
      <Closing />
    </>
  );
}
