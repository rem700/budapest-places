import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

// Before launch every page says "noindex". Crawlers must be able to read that, so nothing is disallowed here.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/' }, ...(site.indexing && { sitemap: `${site.url}/sitemap.xml` }) };
}
