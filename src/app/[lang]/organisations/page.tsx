import { Questions } from '@/components/home/questions';
import {
  Cards,
  CtaBar,
  NumberedList,
  SectionHead,
  Statement,
} from '@/components/sections/blocks';
import { PageHero } from '@/components/sections/page-hero';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { segments } from '@/content/organisations';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/organisations'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/organisations',
    'For organisations',
    'Physician-led prevention for employers, insurers and medical groups, with reporting in aggregate only.',
  );
}

const photos = ['organisations', 'elder-mountain', 'team-clinic'] as const;

export default function OrganisationsPage() {
  return (
    <>
      <LocaleNotice />
      <PageHero
        eyebrow="For organisations"
        title={['Prevention for the people', 'you look after.']}
        body="Employers and insurers see aggregate results only. Individual health data stays with the individual and their care team."
        slides={[
          'mission-helix',
          'organisations',
          'elder-mountain',
          'team-clinic',
        ]}
        crumbs={[{ label: 'Organisations' }]}
        actions={[{ label: 'Talk to our team', href: '/contact' }]}
      />
      <Statement
        eyebrow="Why CADIEUX"
        text="One assessment, one plan and one care team for every person you invite, and a clear, anonymised view of the health of the group."
      />
      <section className="theme-sand section-y">
        <div className="container-page">
          <SectionHead
            eyebrow="Who we work with"
            title={['Three ways', 'to partner.']}
          />
          <Cards
            className="mt-12"
            items={segments.map((s, i) => ({
              kicker: ['I', 'II', 'III'][i],
              title: s.name,
              body: s.intro,
              href: `/organisations/${s.slug}`,
              photo: photos[i],
            }))}
          />
        </div>
      </section>
      <section className="section-y">
        <div className="container-page grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHead eyebrow="Privacy" title={['Aggregate', 'only.']} />
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <NumberedList
              items={[
                {
                  title: 'Individual data stays individual',
                  body: 'Health data stays with the person and their care team.',
                },
                {
                  title: 'Anonymised reports',
                  body: 'Organisations see anonymised, aggregate reports, for groups above a minimum size. [PLACEHOLDER: minimum group size]',
                },
                {
                  title: 'Never sold, never advertised',
                  body: 'We never sell data or use it for advertising.',
                },
              ]}
            />
          </div>
        </div>
      </section>
      <CtaBar
        text="Tell us about the people you look after."
        action={{ label: 'Talk to our team', href: '/contact' }}
      />
      <Questions
        copy={{
          eyebrow: 'Questions',
          title: ['Asked by', 'organisations.'],
          items: segments
            .flatMap((s) => s.faq)
            .filter((f, i, a) => a.findIndex((x) => x.q === f.q) === i)
            .slice(0, 5),
          action: 'Talk to our team',
          note: 'Something we have not covered? Write to us and a person will reply.',
        }}
      />
      <Closing />
    </>
  );
}
