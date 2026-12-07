import { notFound } from 'next/navigation';
import { ArticleView } from '@/components/sections/article-view';
import { Closing } from '@/components/site/closing';
import { LocaleNotice } from '@/components/site/locale-notice';
import { articles, getArticle } from '@/content/journal';
import { asLocale, pageMetadata } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/journal/[slug]'>) {
  const { lang, slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMetadata(asLocale(lang), `/journal/${slug}`, a.title, a.excerpt);
}

export default async function ArticlePage({
  params,
}: PageProps<'/[lang]/journal/[slug]'>) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  return (
    <>
      <LocaleNotice />
      <ArticleView article={a} />
      <Closing />
    </>
  );
}
