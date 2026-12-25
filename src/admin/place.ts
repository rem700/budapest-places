import type { Cafe, Fun, Studio, Text } from '@/data/types';
import { districtOrder } from '@/lib/districts';
import { langs } from '@/lib/i18n/langs';
import { parseUrl } from '@/lib/url';
import type { Kind, Place } from './catalogues';

export const emptyText = (): Text => ({ hu: '', en: '', de: '', ru: '' });
export const ownRoastText: Text = {
  hu: 'saját pörkölés',
  en: 'roasts its own',
  de: 'eigene Röstung',
  ru: 'своя обжарка',
};

export function newPlace(kind: Kind, today: string): Place {
  const base = {
    slug: '',
    name: '',
    district: null,
    address: null,
    lat: null,
    lng: null,
    website: null,
    sources: [],
    checked: today,
    visited: false,
  };
  if (kind === 'studio')
    return { ...base, price: null, minHours: null, daylight: null, pets: null, short: emptyText() } satisfies Studio;
  if (kind === 'fun')
    return { ...base, activities: [], cost: null, minAge: null, booking: null, short: emptyText() } satisfies Fun;
  return {
    ...base,
    beans: null,
    ownRoast: false,
    brew: [],
    wifi: null,
    laptop: null,
    dogs: null,
    terrace: null,
  } satisfies Cafe;
}
/** "Kávé Műhely 2." → "kave-muhely-2" */
export const slugify = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Budapest postcodes carry the district in the middle: 1137 is district XIII. */
export function districtFromPostcode(postcode = '') {
  const digits = /^1(\d\d)\d$/.exec(postcode)?.[1];
  return digits ? (districtOrder[Number(digits) - 1] ?? null) : null;
}
export const hostLabel = (url: string) => parseUrl(url)?.hostname.replace(/^www\./, '') ?? '';

const trimText = (t: Text): Text => ({ hu: t.hu.trim(), en: t.en.trim(), de: t.de.trim(), ru: t.ru.trim() });
const isBlank = (t: Text) => langs.every((l) => !t[l].trim());

/** Trims the texts and turns fields left empty into "unknown", the way the data files store them. */
export function tidy<T extends Place>(place: T): T {
  const p: Record<string, unknown> = { ...place };
  p.name = place.name.trim();
  for (const key of ['address', 'website'] as const) p[key] = place[key]?.trim() || null;
  if (place.phone?.trim()) p.phone = place.phone.trim();
  else delete p.phone;
  if (place.town?.trim()) p.town = place.town.trim();
  else delete p.town;
  p.sources = place.sources
    .map((s) => ({ label: s.label.trim() || hostLabel(s.url.trim()), url: s.url.trim() }))
    .filter((s) => s.url || s.label);

  const text = (key: string, whenBlank: null | undefined) => {
    const value = p[key] as Text | null | undefined;
    if (value && !isBlank(value)) p[key] = trimText(value);
    else if (whenBlank === null) p[key] = null;
    else delete p[key];
  };
  if ('price' in place) {
    p.short = trimText(place.short);
    text('details', undefined);
    text('petsNote', undefined);
    if (place.rates?.length) p.rates = place.rates.map((r) => ({ ...r, room: trimText(r.room) }));
    else delete p.rates;
  } else if ('activities' in place) {
    p.short = trimText(place.short);
    text('hours', undefined);
    text('details', undefined);
  } else {
    text('beans', null);
    text('laptop', null);
    text('note', undefined);
    p.brew = [...new Set(place.brew.map((b) => b.trim()).filter(Boolean))];
  }
  return p as T;
}
