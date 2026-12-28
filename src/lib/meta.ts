import type { Metadata } from 'next';
import { langs, type Lang } from './i18n';
import { absoluteUrl, site } from './site';

export const languageAlternates = (path: string) => ({
  ...Object.fromEntries(langs.map((l) => [l, absoluteUrl(l, path)])),
  'x-default': absoluteUrl('en', path),
});

const MAX_TITLE = 52; // search results cut long titles, so the name of the site is added only when it fits
export function meta(lang: Lang, path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(lang, path);
  return {
    title: title.length > MAX_TITLE ? title : `${title} | ${site.name}`,
    description,
    robots: site.indexing ? undefined : { index: false, follow: false },
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: lang,
      type: 'website',
      images: [{ url: `${site.url}/og/${lang}.png`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
