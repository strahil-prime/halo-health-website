import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { CursorFollower } from '@/components/motion/cursor';
import { Intro, IntroScript } from '@/components/motion/intro';
import { PageCurtain } from '@/components/motion/curtain';
import { MotionProvider } from '@/components/motion/motion-provider';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { Footer } from '@/components/site/footer';
import { Header } from '@/components/site/header';
import { LocaleProvider } from '@/components/site/locale-provider';
import { StickyCta } from '@/components/site/sticky-cta';
import { site } from '@/content/site';
import { env } from '@/lib/env';
import { isLocale, localeMeta, locales } from '@/lib/i18n';
import { shareImage } from '@/lib/metadata';
import '../globals.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(env.siteUrl),
  title: {
    default: 'CADIEUX · Preventive health and longevity',
    template: '%s · CADIEUX',
  },
  description:
    'Physician-led preventive health and longevity care. One assessment, one personal plan and one care team, built into the way you already live.',
  openGraph: {
    title: 'CADIEUX · Supercharge your health',
    description:
      'Physician-led preventive health and longevity care, in person and in everyday life.',
    type: 'website',
    siteName: 'CADIEUX',
    images: [shareImage],
  },
  twitter: { card: 'summary_large_image', images: [shareImage] },
  // Soft launch: copy and photography are still draft, so search engines are
  // asked to stay out. Remove this line for the public launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#eee8e0',
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const copy = site[lang];
  return (
    <html lang={localeMeta[lang].htmlLang} suppressHydrationWarning>
      <head>
        <IntroScript />
        <link
          rel="preload"
          href="/fonts/cormorant-garamond-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="/fonts/archivo-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin=""
        />
      </head>
      <body>
        <Intro line={copy.footer.intro} />
        <LocaleProvider value={{ lang, copy, available: locales }}>
          <a
            href="#main"
            className="sr-only z-100 rounded-full bg-navy px-5 py-3 text-label text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
          >
            {copy.ui.skip}
          </a>
          <MotionProvider>
            <SmoothScroll>
              <Header />
              <main id="main" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer />
              <StickyCta />
              <PageCurtain />
              <CursorFollower />
            </SmoothScroll>
          </MotionProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
