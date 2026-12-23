import type { Cafe, Studio } from '@/data/types';
import type { Lang } from './i18n';
import { absoluteUrl } from './site';

type Kind = 'studios' | 'coffee';

/** schema.org description of a place. Unknown facts are left out. */
export function placeJsonLd(place: Studio | Cafe, kind: Kind, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': kind === 'coffee' ? 'CafeOrCoffeeShop' : 'LocalBusiness',
    name: place.name,
    url: place.website ?? absoluteUrl(lang, `${kind}/${place.slug}/`),
    ...(place.phone && { telephone: place.phone }),
    ...(place.address && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: place.address,
        addressLocality: 'Budapest',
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
    itemListElement: items.map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      item: absoluteUrl(lang, x.path),
    })),
  };
}
