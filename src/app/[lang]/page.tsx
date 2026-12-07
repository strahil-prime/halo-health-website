import { Foundations } from '@/components/home/foundations';
import { Hero } from '@/components/home/hero';
import { Journal } from '@/components/home/journal';
import { Mission } from '@/components/home/mission';
import { Organisations } from '@/components/home/organisations';
import { Programmes } from '@/components/home/programmes';
import { Questions } from '@/components/home/questions';
import { Steps } from '@/components/home/steps';
import { Team } from '@/components/home/team';
import { Closing } from '@/components/site/closing';
import { home } from '@/content/home';
import { asLocale } from '@/lib/metadata';

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const lang = asLocale((await params).lang);
  const copy = home[lang];
  return (
    <>
      <Hero copy={copy.hero} />
      <Mission copy={copy.mission} />
      <Programmes copy={copy.programmes} />
      <Foundations copy={copy.foundations} />
      <Steps copy={copy.steps} />
      <Journal copy={copy.journal} />
      <Team copy={copy.team} />
      <Organisations copy={copy.organisations} />
      <Questions copy={copy.questions} />
      <Closing />
    </>
  );
}
