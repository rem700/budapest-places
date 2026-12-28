import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import type { AnyPlace, Cafe, Fun, Studio } from '@/data/types';
import { isBuda } from './districts';
import type { Point } from './geo';
import type { Dict, Lang } from './i18n';
import type { MapPlace } from './nearest';
import { costLabel, hourly, priceLabel } from './price';
import { kindOf, type Section } from './sections';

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
export const funFilters: readonly Filter<Fun>[] = [
  { key: 'arcade', label: 'aArcade', test: (f) => f.activities.includes('arcade') },
  { key: 'rage', label: 'aRage', test: (f) => f.activities.includes('rage') },
  { key: 'archery', label: 'aArchery', test: (f) => f.activities.includes('archery') },
  { key: 'axes', label: 'aAxes', test: (f) => f.activities.includes('axes') },
  { key: 'knives', label: 'aKnives', test: (f) => f.activities.includes('knives') },
  { key: 'darts', label: 'aDarts', test: (f) => f.activities.includes('darts') },
];
const matching = <T>(filters: readonly Filter<T>[], place: T) => filters.filter((f) => f.test(place)).map((f) => f.key);
export const filterLabels = <T>(filters: readonly Filter<T>[], d: Dict) =>
  filters.map((f) => ({ key: f.key, label: d[f.label] }));

const brewNames: Record<string, Partial<Record<Lang, string>>> = {
  espresso: { hu: 'eszpresszó', de: 'Espresso', ru: 'эспрессо' },
  filter: { de: 'Filter', ru: 'фильтр' },
  syphon: { hu: 'szifon', de: 'Syphon', ru: 'сифон' },
  nitro: { de: 'Nitro', ru: 'нитро' },
  'cold brew': { de: 'Cold Brew', ru: 'колд-брю' },
  'batch brew': { de: 'Batch Brew', ru: 'батч-брю' },
  'pour-over': { de: 'Handfilter', ru: 'пуровер' },
};
export const brewText = (c: Cafe, lang: Lang) => c.brew.map((b) => brewNames[b]?.[lang] ?? b).join(', ');

function extras(c: Cafe, d: Dict, lang: Lang) {
  const known = [
    c.wifi && d.fWifi,
    c.laptop && `${d.laptop}: ${c.laptop[lang]}`,
    c.dogs && d.dogsOk,
    c.terrace && d.terrace,
  ];
  return known.filter(Boolean).join(', ');
}
type Address = Pick<AnyPlace, 'district' | 'town' | 'address'>;
export const districtLabel = ({ district, town }: Omit<Address, 'address'>, d: Dict) =>
  town ?? (district ? `${district}. ker.` : d.address);
const fullAddress = (p: Address, d: Dict) => `${districtLabel(p, d)}, ${p.address ?? d.unknown}`;

/** "Budapest, District VII", or the town for places outside the city */
export const areaName = ({ district, town }: Omit<Address, 'address'>, d: Dict) =>
  town ?? [d.city, district && d.inDistrict.replace('{d}', district)].filter(Boolean).join(', ');
export const slugOf = (href: string) => href.split('/').at(-2) ?? '';

export const routeUrl = ({ name, address, town = 'Budapest' }: Pick<AnyPlace, 'name' | 'address' | 'town'>) =>
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent([name, address, town].filter(Boolean).join(', '));

export function studioRows(d: Dict, lang: Lang) {
  return studios.map((s) => {
    const price = priceLabel(s, d, lang);
    return {
      href: `/${lang}/studios/${s.slug}/`,
      name: s.name,
      district: s.district,
      districtLabel: districtLabel(s, d),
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
    address: fullAddress(c, d),
    beans: c.beans?.[lang] ?? '',
    brew: brewText(c, lang),
    extra: extras(c, d, lang) || c.note?.[lang] || '',
    tags: matching(cafeFilters, c),
    ownRoast: c.ownRoast,
  }));
}
export type CafeRow = ReturnType<typeof cafeRows>[number];

/** "Archery, knife throwing". German nouns keep their capital letters. */
export const activityText = (f: Fun, d: Dict, lang: Lang) =>
  funFilters
    .filter((x) => x.test(f))
    .map((x, i) => (i === 0 || lang === 'de' ? d[x.label] : d[x.label].toLowerCase()))
    .join(', ');

export function funRows(d: Dict, lang: Lang) {
  return fun.map((f) => {
    const cost = costLabel(f, d, lang);
    return {
      href: `/${lang}/fun/${f.slug}/`,
      name: f.name,
      district: f.district,
      districtLabel: districtLabel(f, d),
      address: f.address ?? d.unknown,
      summary: f.short[lang],
      price: cost.big,
      priceNote: cost.note,
      tags: matching(funFilters, f),
      has: funFilters.filter((x) => x.test(f)).map((x) => d[x.label]),
    };
  });
}
export type FunRow = ReturnType<typeof funRows>[number];

export function mapPlaces(d: Dict, lang: Lang): MapPlace[] {
  const common = (p: AnyPlace, section: Section) => ({
    key: `${section}/${p.slug}`,
    kind: kindOf[section],
    name: p.name,
    href: `/${lang}/${section}/${p.slug}/`,
    address: fullAddress(p, d),
    route: routeUrl(p),
    at: p.lat !== null && p.lng !== null ? ([p.lat, p.lng] satisfies Point) : null,
  });
  return [
    ...studios.map((s) => {
      const price = priceLabel(s, d, lang);
      return {
        ...common(s, 'studios'),
        info: [price.big, price.note].filter(Boolean).join(' '),
      };
    }),
    ...cafes.map((c) => ({
      ...common(c, 'coffee'),
      info: c.beans?.[lang] || brewText(c, lang) || c.address || d.unknown,
    })),
    ...fun.map((f) => ({
      ...common(f, 'fun'),
      info: activityText(f, d, lang),
    })),
  ];
}
