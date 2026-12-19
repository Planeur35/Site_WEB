import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildMetadata } from '@/lib/metadata';
import PortableText from '@/components/sanity/PortableText';
import Kicker from '@/components/ui/Kicker';
import SitePageHero from '@/components/ui/SitePageHero';
import { hasHistoryContent } from '@/lib/optionalPages';
import { sanityFetch } from '@/lib/sanity/fetch';
import { localize, nonEmpty } from '@/lib/sanity/localize';
import { clubHistoryQuery } from '@/lib/sanity/queries';
import type { ClubHistory } from '@/lib/sanity/types';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta.history' });
  return buildMetadata({ title: t('title'), description: t('description'), locale, pathname: '/histoire' });
}

/** The history of the association, laid out like a magazine article. Hidden while its content is empty. */
export default async function HistoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('history');
  const tClub = await getTranslations('club');

  const history = await sanityFetch<ClubHistory | null>(clubHistoryQuery, null);
  // Off until Studio → Histoire de l’association has some content (same rule as the menu, the footer and the sitemap)
  if (!hasHistoryContent(history)) notFound();

  const title = localize(history?.title, locale) ?? t('heroTitle');
  const intro = localize(history?.intro, locale);
  const body = nonEmpty(localize(history?.body, locale));

  return (
    <>
      <SitePageHero page="history" kicker={t('heroKicker')} title={title} variant={0} />
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:px-8 md:py-24">
        {intro && (
          <p className="font-serif font-normal text-xl leading-relaxed text-slate-800 first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-bold first-letter:text-sky-950">
            {intro}
          </p>
        )}
        {body && <PortableText value={body} className="mt-8" />}
        {history?.anecdotes?.map((anecdote) => (
          <aside key={anecdote._key} className="mt-8 border-l-2 border-sky-500 py-1 pl-6">
            <Kicker>
              {tClub('anecdote')} · {localize(anecdote.title, locale)}
            </Kicker>
            <p className="font-serif font-normal text-lg leading-relaxed text-slate-700">{localize(anecdote.text, locale)}</p>
          </aside>
        ))}
      </article>
    </>
  );
}
