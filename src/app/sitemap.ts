import type { MetadataRoute } from 'next';
import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import { langs } from '@/lib/i18n';
import { languageAlternates } from '@/lib/meta';
import { absoluteUrl, site } from '@/lib/site';
import { topics } from '@/lib/topics';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexing) return [];
  const pages: { path: string; lastModified?: string }[] = [
    { path: '' },
    { path: 'studios/' },
    { path: 'coffee/' },
    { path: 'fun/' },
    { path: 'map/' },
    ...topics.map((t) => ({ path: `${t.slug}/` })),
    ...studios.map((s) => ({ path: `studios/${s.slug}/`, lastModified: s.checked })),
    ...cafes.map((c) => ({ path: `coffee/${c.slug}/`, lastModified: c.checked })),
    ...fun.map((f) => ({ path: `fun/${f.slug}/`, lastModified: f.checked })),
  ];
  return pages.flatMap(({ path, lastModified }) =>
    langs.map((lang) => ({
      url: absoluteUrl(lang, path),
      lastModified,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
