import { districtNames } from '@/lib/districts';
import { langs } from '@/lib/i18n';
import type { Cafe, Studio, Text } from './types';

// Roughly the limits of Budapest. Catches swapped or mistyped coordinates.
const area = { lat: [47.34, 47.62], lng: [18.9, 19.35] } as const;
const inside = (n: number, [min, max]: readonly [number, number]) => n >= min && n <= max;
const isHttps = (s: string) => URL.canParse(s) && new URL(s).protocol === 'https:';

/** Lists what is wrong with the places. An empty list means the data is fine. */
export function findProblems(places: readonly (Studio | Cafe)[]): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const p of places) {
    const report = (text: string) => problems.push(`${p.slug || p.name}: ${text}`);

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) report(`bad slug "${p.slug}"`);
    if (seen.has(p.slug)) report('slug is used twice');
    seen.add(p.slug);

    if (p.district !== null && !(p.district in districtNames)) report(`unknown district "${p.district}"`);
    if ((p.lat === null) !== (p.lng === null)) report('only one coordinate is set');
    if (p.lat !== null && p.lng !== null) {
      if (!inside(p.lat, area.lat) || !inside(p.lng, area.lng))
        report(`coordinates ${p.lat}, ${p.lng} are outside Budapest`);
      if (p.address === null) report('has coordinates but no address');
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.checked) || Number.isNaN(Date.parse(p.checked)))
      report(`bad date "${p.checked}"`);
    for (const url of [p.website, ...p.sources.map((s) => s.url)])
      if (url !== null && !isHttps(url)) report(`bad link "${url}"`);

    const texts: (Text | null | undefined)[] =
      'price' in p
        ? [p.short, p.details, p.petsNote, ...(p.rates ?? []).map((r) => r.room)]
        : [p.beans, p.laptop, p.note];
    for (const t of texts) for (const l of langs) if (t && !t[l].trim()) report(`empty text in "${l}"`);

    if ('price' in p) {
      if (p.price && !(Number.isInteger(p.price.amount) && p.price.amount > 0))
        report('price must be a positive whole number');
      if (p.minHours !== null && !(p.minHours > 0)) report('minimum hours must be positive');
      if (p.rates && !p.rates.some((r) => r.day === p.price?.amount))
        report('the main price is missing from the rates');
    } else if (new Set(p.brew).size !== p.brew.length) report('a brew method is listed twice');
  }
  return problems;
}
export function assertValid<T extends Studio | Cafe>(places: readonly T[]): readonly T[] {
  const problems = findProblems(places);
  if (problems.length > 0) throw new Error(`Problems in the place data:\n- ${problems.join('\n- ')}`);
  return places;
}
