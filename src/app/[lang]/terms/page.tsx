import { LegalView } from '@/components/sections/legal-view';
import { LocaleNotice } from '@/components/site/locale-notice';
import { legal } from '@/content/legal';
import { asLocale, pageMetadata } from '@/lib/metadata';

const doc = legal.find((d) => d.slug === 'terms')!;

export async function generateMetadata({ params }: PageProps<'/[lang]/terms'>) {
  return pageMetadata(
    asLocale((await params).lang),
    '/terms',
    'Terms of use',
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
