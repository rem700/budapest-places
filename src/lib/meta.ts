import type { Metadata } from 'next';
import { langs } from './i18n';
import { site } from './site';
export function meta(lang: string, path: string, title: string, description: string): Metadata {
  const url = (l: string) => `${site.url}/${l}/${path}`;
  return { title: `${title} | ${site.name}`, description,
    robots: site.indexing ? undefined : { index: false, follow: false },
    alternates: { canonical: url(lang), languages: { ...Object.fromEntries(langs.map((l) => [l, url(l)])), 'x-default': url('en') } },
    openGraph: { title, description, url: url(lang), siteName: site.name, locale: lang } };
}
