import {
  Cards,
  CtaBar,
  SectionHead,
  SplitFeature,
  Statement,
} from '@/components/sections/blocks';
import { CollageHero } from '@/components/sections/collage-hero';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/care-team'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/care-team',
    'Care team',
    'Your physician, coach and care navigator: one team that knows your results and each other.',
  );
}

export default function CareTeamPage() {
  return (
    <>
      <LocaleNotice />
      <CollageHero
        eyebrow="Your care team"
        title={['The people behind', 'your plan.']}
        body="One team that knows your results and each other. You meet them by name when you begin, and you never have to tell your story twice."
        crumbs={[{ label: 'Care team' }]}
        people={[
          { photo: 'team-physician', label: 'Your physician' },
          { photo: 'team-coach', label: 'Your coach' },
          { photo: 'team-navigator', label: 'Your care navigator' },
        ]}
      />
      <Statement
        eyebrow="One team"
        text="Your physician leads your care, your coach helps you live the plan, and your care navigator makes sure nothing falls between the gaps."
      />
      <SplitFeature
        id="physician"
        eyebrow="Your physician"
        title={['Reviews and signs', 'every result.']}
        body="A licensed physician reviews your assessment, signs your results and explains them in plain language. They lead your plan and decide, with you, what is indicated next."
        bullets={[
          'Reviews and signs every result.',
          'Explains in plain language.',
          'Leads your plan and your reviews.',
        ]}
        photo="team-physician"
        tall
        className="theme-sand"
      />
      <SplitFeature
        id="coach"
        eyebrow="Your coach"
        title={['Turns the plan into', 'daily habits.']}
        body="Your coach helps you turn the plan into a few small actions each day, checks in regularly and helps you adjust when life gets busy."
        bullets={[
          'Regular check-ins.',
          'Small, practical steps.',
          'Support on the hard weeks.',
        ]}
        photo="team-coach"
        tall
        flip
      />
      <SplitFeature
        id="navigator"
        eyebrow="Your care navigator"
        title={['Books, reminds', 'and answers.']}
        body="Your care navigator books your appointments and tests, sends reminders and answers practical questions, so you can focus on your health."
        bullets={[
          'Books appointments and tests.',
          'Sends reminders.',
          'Answers practical questions.',
        ]}
        photo="team-navigator"
        tall
        className="theme-sand"
      />
      <section className="section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Partners"
            title={['Brought in', 'when indicated.']}
            body="Partner clinics and specialists, chosen for unhurried care. [PLACEHOLDER: partner clinic names]"
          />
          <Cards
            className="mt-12"
            columns={2}
            items={[
              {
                title: 'Partner clinics',
                body: 'Unhurried time for indicated measurements and tests.',
                photo: 'team-clinic',
              },
              {
                title: 'Partner specialists',
                body: 'Referred by your physician when your results indicate it.',
                photo: 'team-specialist',
              },
            ]}
          />
        </div>
      </section>
      <CtaBar
        text="You meet your care team by name when you begin."
        action={{ label: 'Start your assessment', href: 'platform:assessment' }}
      />
      <div className="section-t" />
      <Closing />
    </>
  );
}
