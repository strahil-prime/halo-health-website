import { JournalIndex } from '@/components/sections/journal-index';
import { PlainHead } from '@/components/sections/blocks';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { asLocale, pageMetadata } from '@/lib/metadata';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/journal'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/journal',
    'Journal',
    'Notes on living well, longer: nutrition, movement, sleep and recovery, in plain language.',
  );
}

export default function JournalPage() {
  return (
    <>
      <LocaleNotice />
      <PlainHead
        eyebrow="Journal"
        title={['Notes on living well,', 'longer.']}
        body="Short, practical notes on nutrition, movement, sleep and recovery, written in plain language and reviewed by our clinical team."
        crumbs={[{ label: 'Journal' }]}
      />
      <JournalIndex />
      <Closing />
    </>
  );
}
