import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { disabledPageKeys } from '@/lib/optionalPages';
import { sanityFetch } from '@/lib/sanity/fetch';
import { allArticlesQuery, allFlightStoriesQuery, clubHistoryQuery, siteSettingsQuery } from '@/lib/sanity/queries';
import type { Article, ClubHistory, FlightStory, SiteSettings } from '@/lib/sanity/types';

export const revalidate = 60;

const BASE_URL = 'https://www.planeur35.org';

// Priority mapping based on page depth/importance
const priorityMap: Record<string, number> = {
  '/': 1.0,
  '/decouvrir': 0.9,
  '/club': 0.8,
  '/adherer': 0.8,
  '/tarifs': 0.7,
  '/actualites': 0.8,
  '/planeurs': 0.7,
  '/contact': 0.7,
  '/recits': 0.6,
  '/galerie': 0.6,
  '/webcam': 0.5,
  '/liens': 0.5,
  '/mentions-legales': 0.3,
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // Optional pages that are switched off are left out
  const settings = await sanityFetch<SiteSettings | null>(siteSettingsQuery, null);
  const history = await sanityFetch<ClubHistory | null>(clubHistoryQuery, null);
  const off = disabledPageKeys(settings, history);
  const optionalPaths: Record<string, string> = { '/webcam': 'webcam', '/galerie': 'gallery', '/histoire': 'history' };

  // Static pages for both locales
  for (const [key, value] of Object.entries(routing.pathnames)) {
    // Skip dynamic routes like /actualites/[slug] and /recits/[slug]
    if (key.includes('[')) continue;
    if (optionalPaths[key] && off.includes(optionalPaths[key])) continue;

    const priority = priorityMap[key] ?? 0.5;
    const changeFrequency = priority >= 0.8 ? 'weekly' : 'monthly';

    for (const locale of routing.locales) {
      const localePath =
        typeof value === 'string'
          ? value
          : (value as Record<string, string>)[locale] || key;

      entries.push({
        url: `${BASE_URL}/${locale}${localePath === '/' ? '' : localePath}`,
        lastModified: new Date(),
        changeFrequency: changeFrequency as 'weekly' | 'monthly',
        priority,
      });
    }
  }

  // Dynamic article pages
  const articles = await sanityFetch<Article[]>(allArticlesQuery, []);

  for (const article of articles) {
    const slug = article.slug.current;

    for (const locale of routing.locales) {
      const pathConfig = routing.pathnames['/actualites/[slug]'];
      const basePath =
        typeof pathConfig === 'string'
          ? pathConfig
          : (pathConfig as Record<string, string>)[locale];
      const articlePath = basePath.replace('[slug]', slug);

      entries.push({
        url: `${BASE_URL}/${locale}${articlePath}`,
        lastModified: article.publishedAt ? new Date(article.publishedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
      });
    }
  }

  // Dynamic flight story pages
  const stories = await sanityFetch<FlightStory[]>(allFlightStoriesQuery, []);

  for (const story of stories) {
    if (!story.slug?.current) continue;

    for (const locale of routing.locales) {
      const pathConfig = routing.pathnames['/recits/[slug]'];
      const basePath =
        typeof pathConfig === 'string'
          ? pathConfig
          : (pathConfig as Record<string, string>)[locale];

      entries.push({
        url: `${BASE_URL}/${locale}${basePath.replace('[slug]', story.slug.current)}`,
        lastModified: story.flightDate ? new Date(story.flightDate) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.5,
      });
    }
  }

  return entries;
}
