import { LegalView } from '@/components/sections/legal-view';
import { LocaleNotice } from '@/components/site/locale-notice';
import { legal } from '@/content/legal';
import { asLocale, pageMetadata } from '@/lib/metadata';

const doc = legal.find((d) => d.slug === 'cookies')!;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/cookies'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/cookies',
    'Cookie settings',
    doc.summary[0] ?? '',
  );
}

export default function Page() {
  return (
    <>
      <LocaleNotice />
      <LegalView doc={doc} />
    </>
  );
}
