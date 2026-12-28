import type { AnyPlace } from '@/data/types';
import type { Lang } from './i18n';
import type { Section } from './sections';
import { absoluteUrl, site } from './site';

const types = { studios: 'LocalBusiness', coffee: 'CafeOrCoffeeShop', fun: 'EntertainmentBusiness' };

/** schema.org description of a place. Unknown facts are left out. */
export function placeJsonLd(place: AnyPlace, section: Section, lang: Lang, price?: string) {
  const page = absoluteUrl(lang, `${section}/${place.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@type': types[section],
    '@id': page,
    name: place.name,
    mainEntityOfPage: page,
    url: place.website ?? page,
    ...(price && { priceRange: price }),
    ...(place.phone && { telephone: place.phone }),
    ...(place.address && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: place.address,
        addressLocality: place.town ?? 'Budapest',
        addressCountry: 'HU',
      },
    }),
    ...(place.lat !== null &&
      place.lng !== null && { geo: { '@type': 'GeoCoordinates', latitude: place.lat, longitude: place.lng } }),
  };
}
export function breadcrumbJsonLd(lang: Lang, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: site.name, path: '' }, ...items].map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      item: absoluteUrl(lang, x.path),
    })),
  };
}

export function listJsonLd(name: string, rows: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: rows.length,
    itemListElement: rows.map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      url: site.url + x.href,
    })),
  };
}
/** Tells search engines the name of the site and who runs it. */
export function siteJsonLd(lang: Lang) {
  const organization = { '@type': 'Organization', '@id': `${site.url}/#owner`, name: site.name, url: site.url };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...organization,
        logo: `${site.url}/apple-icon.png`,
        ...(site.contactEmail && { email: site.contactEmail }),
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#site`,
        name: site.name,
        url: absoluteUrl(lang),
        inLanguage: lang,
        publisher: { '@id': organization['@id'] },
      },
    ],
  };
}
