import { LegalView } from '@/components/sections/legal-view';
import { LocaleNotice } from '@/components/site/locale-notice';
import { legal } from '@/content/legal';
import { asLocale, pageMetadata } from '@/lib/metadata';

const doc = legal.find((d) => d.slug === 'privacy')!;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/privacy'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/privacy',
    'Privacy notice',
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
