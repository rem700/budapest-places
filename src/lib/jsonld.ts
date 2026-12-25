import type { AnyPlace } from '@/data/types';
import type { Lang } from './i18n';
import type { Section } from './sections';
import { absoluteUrl } from './site';

const types = { studios: 'LocalBusiness', coffee: 'CafeOrCoffeeShop', fun: 'EntertainmentBusiness' };

/** schema.org description of a place. Unknown facts are left out. */
export function placeJsonLd(place: AnyPlace, section: Section, lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': types[section],
    name: place.name,
    url: place.website ?? absoluteUrl(lang, `${section}/${place.slug}/`),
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
    itemListElement: items.map((x, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: x.name,
      item: absoluteUrl(lang, x.path),
    })),
  };
}
