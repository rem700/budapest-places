import { cafes } from '@/data/cafes';
import { studios } from '@/data/studios';
import type { Cafe, Studio } from '@/data/types';
import { isBuda } from './districts';
import type { Point } from './geo';
import type { Dict, Lang } from './i18n';
import type { MapPlace } from './nearest';
import { hourly, priceLabel } from './price';

// Turns the raw data into ready-made rows for one language.
// Pages pass these rows to the interactive parts, so browsers never load the full data set.

type Filter<T> = { key: string; label: keyof Dict; test: (place: T) => boolean };

const CHEAP_FT = 13_000;
export const studioFilters: readonly Filter<Studio>[] = [
  { key: 'light', label: 'fLight', test: (s) => s.daylight === true },
  { key: 'pets', label: 'fPets', test: (s) => s.pets === true },
  { key: 'hour', label: 'fHour', test: (s) => s.minHours === 1 },
  { key: 'cheap', label: 'fCheap', test: (s) => (hourly(s) ?? Infinity) <= CHEAP_FT },
];
export const cafeFilters: readonly Filter<Cafe>[] = [
  { key: 'own', label: 'fOwn', test: (c) => c.ownRoast },
  { key: 'v60', label: 'fV60', test: (c) => c.brew.includes('V60') },
  { key: 'wifi', label: 'fWifi', test: (c) => c.wifi === true },
  { key: 'dogs', label: 'fDogs', test: (c) => c.dogs === true },
  { key: 'buda', label: 'fBuda', test: (c) => isBuda(c.district) },
];
const matching = <T>(filters: readonly Filter<T>[], place: T) => filters.filter((f) => f.test(place)).map((f) => f.key);
export const filterLabels = <T>(filters: readonly Filter<T>[], d: Dict) =>
  filters.map((f) => ({ key: f.key, label: d[f.label] }));

const brewNames: Record<string, Partial<Record<Lang, string>>> = {
  espresso: { hu: 'eszpresszó', ru: 'эспрессо' },
  filter: { ru: 'фильтр' },
  syphon: { hu: 'szifon', ru: 'сифон' },
  nitro: { ru: 'нитро' },
  'cold brew': { ru: 'колд-брю' },
  'batch brew': { ru: 'батч-брю' },
  'pour-over': { ru: 'пуровер' },
};
export const brewText = (c: Cafe, lang: Lang) => c.brew.map((b) => brewNames[b]?.[lang] ?? b).join(', ');

function extras(c: Cafe, d: Dict, lang: Lang) {
  const known = [
    c.wifi && 'Wi-Fi',
    c.laptop && `${d.laptop}: ${c.laptop[lang]}`,
    c.dogs && d.dogsOk,
    c.terrace && d.terrace,
  ];
  return known.filter(Boolean).join(', ');
}
export const districtLabel = (district: string | null, d: Dict) => (district ? `${district}. ker.` : d.address);

export const routeUrl = (name: string, address: string) =>
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${name}, ${address}, Budapest`);

export function studioRows(d: Dict, lang: Lang) {
  return studios.map((s) => {
    const price = priceLabel(s, d, lang);
    return {
      href: `/${lang}/studios/${s.slug}/`,
      name: s.name,
      district: s.district,
      districtLabel: districtLabel(s.district, d),
      address: s.address ?? d.unknown,
      summary: s.short[lang],
      price: price.big,
      priceNote: price.note,
      hourly: hourly(s),
      tags: matching(studioFilters, s),
      has: studioFilters.filter((f) => f.key !== 'cheap' && f.test(s)).map((f) => d[f.label]),
    };
  });
}
export type StudioRow = ReturnType<typeof studioRows>[number];

/** Unknown facts stay empty: a list of a hundred places is easier to read without them. */
export function cafeRows(d: Dict, lang: Lang) {
  return cafes.map((c) => ({
    href: `/${lang}/coffee/${c.slug}/`,
    name: c.name,
    district: c.district,
    address: `${districtLabel(c.district, d)}, ${c.address ?? d.unknown}`,
    beans: c.beans?.[lang] ?? '',
    brew: brewText(c, lang),
    extra: extras(c, d, lang) || c.note?.[lang] || '',
    tags: matching(cafeFilters, c),
    ownRoast: c.ownRoast,
  }));
}
export type CafeRow = ReturnType<typeof cafeRows>[number];

export function mapPlaces(d: Dict, lang: Lang): MapPlace[] {
  const common = (p: Studio | Cafe, section: 'studios' | 'coffee') => ({
    key: `${section}/${p.slug}`,
    name: p.name,
    href: `/${lang}/${section}/${p.slug}/`,
    address: `${districtLabel(p.district, d)}, ${p.address ?? d.unknown}`,
    route: routeUrl(p.name, p.address ?? ''),
    at: p.lat !== null && p.lng !== null ? ([p.lat, p.lng] satisfies Point) : null,
  });
  return [
    ...studios.map((s) => {
      const price = priceLabel(s, d, lang);
      return {
        ...common(s, 'studios'),
        kind: 'studio' as const,
        info: [price.big, price.note].filter(Boolean).join(' '),
      };
    }),
    ...cafes.map((c) => ({
      ...common(c, 'coffee'),
      kind: 'cafe' as const,
      info: c.beans?.[lang] || brewText(c, lang) || c.address || d.unknown,
    })),
  ];
}
