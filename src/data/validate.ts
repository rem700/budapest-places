import { districtOrder } from '@/lib/districts';
import { langs } from '@/lib/i18n/langs';
import { parseUrl } from '@/lib/url';
import type { Activity, AnyPlace, CostUnit } from './types';

export const activities: readonly Activity[] = ['arcade', 'rage', 'archery', 'axes', 'knives', 'darts'];
export const costUnits: readonly CostUnit[] = ['visit', 'person', 'personHour', 'hour', 'laneHour', 'package', 'token'];
export type Problem = { field: string; message: string };

// Roughly the limits of Budapest. Catches swapped or mistyped coordinates.
const area = { lat: [47.34, 47.62], lng: [18.9, 19.35] } as const;
const inside = (n: number, [min, max]: readonly [number, number]) => n >= min && n <= max;
const isHttps = (s: unknown) => typeof s === 'string' && parseUrl(s)?.protocol === 'https:';
const isText = (s: unknown) => typeof s === 'string' && s.trim() !== '';
const isYesNoUnknown = (v: unknown) => v === null || typeof v === 'boolean';
const isPositive = (n: unknown) => Number.isInteger(n) && (n as number) > 0;
const isNumberOrNull = (n: unknown) => n === null || Number.isFinite(n);

/** The data is edited outside the code, so the compiler cannot vouch for it and every field is checked here. */
export function problemsOf(p: AnyPlace): Problem[] {
  const problems: Problem[] = [];
  const report = (field: string, message: string) => problems.push({ field, message });
  const checkText = (field: string, text: unknown, optional = true) => {
    if (text === null || text === undefined) {
      if (!optional) report(field, `no text in "${field}"`);
      return;
    }
    for (const l of langs)
      if (!isText((text as Record<string, unknown>)[l])) report(field, `empty text in "${l}" (${field})`);
  };

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug)) report('slug', `bad slug "${p.slug}"`);
  if (!isText(p.name)) report('name', 'no name');
  if (p.district !== null && !districtOrder.includes(p.district))
    report('district', `unknown district "${p.district}"`);
  if (p.town !== undefined && (!isText(p.town) || p.district !== null))
    report('town', 'a town must be a text and excludes a district');
  if (p.address !== null && !isText(p.address)) report('address', 'address must be a text or null');
  if (!isNumberOrNull(p.lat) || !isNumberOrNull(p.lng)) report('point', 'coordinates must be numbers or null');
  else if ((p.lat === null) !== (p.lng === null)) report('point', 'only one coordinate is set');
  else if (p.lat !== null && p.lng !== null) {
    if (!inside(p.lat, area.lat) || !inside(p.lng, area.lng))
      report('point', `coordinates ${p.lat}, ${p.lng} are outside Budapest`);
    if (p.address === null) report('address', 'has coordinates but no address');
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(p.checked) || Number.isNaN(Date.parse(p.checked)))
    report('checked', `bad date "${p.checked}"`);
  if (typeof p.visited !== 'boolean') report('visited', '"visited" must be true or false');
  if (p.website !== null && !isHttps(p.website)) report('website', `bad link "${p.website}"`);
  if (p.phone !== undefined && !/^\+?[\d ()/-]{6,}$/.test(p.phone)) report('phone', `bad phone "${p.phone}"`);
  if (!Array.isArray(p.sources)) report('sources', 'sources must be a list');
  else
    for (const s of p.sources) {
      if (!isHttps(s.url)) report('sources', `bad link "${s.url}"`);
      if (!isText(s.label)) report('sources', 'a source has no label');
    }

  if ('price' in p) {
    if (p.price !== null) {
      if (!isPositive(p.price.amount)) report('price', 'price must be a positive whole number');
      if (!['net', 'gross', 'unknown'].includes(p.price.vat)) report('price', `unknown VAT kind "${p.price.vat}"`);
      if (!['hour', 'session30'].includes(p.price.per)) report('price', `unknown price unit "${p.price.per}"`);
    }
    if (p.minHours !== null && !(p.minHours > 0)) report('minHours', 'minimum hours must be positive');
    if (!isYesNoUnknown(p.daylight)) report('daylight', '"daylight" must be true, false or null');
    if (!isYesNoUnknown(p.pets)) report('pets', '"pets" must be true, false or null');
    checkText('short', p.short, false);
    checkText('details', p.details);
    checkText('petsNote', p.petsNote);
    for (const r of p.rates ?? []) {
      checkText('rates', r.room, false);
      if (!isPositive(r.day) || !isPositive(r.off)) report('rates', 'rates must be positive whole numbers');
    }
    if (p.rates && !p.rates.some((r) => r.day === p.price?.amount))
      report('rates', 'the main price is missing from the rates');
  } else if ('activities' in p) {
    if (!Array.isArray(p.activities) || p.activities.length === 0 || !p.activities.every((a) => activities.includes(a)))
      report('activities', 'choose at least one known activity');
    else if (new Set(p.activities).size !== p.activities.length) report('activities', 'an activity is listed twice');
    if (p.cost !== null) {
      if (!isPositive(p.cost.amount)) report('cost', 'price must be a positive whole number');
      if (!costUnits.includes(p.cost.per)) report('cost', `unknown price unit "${p.cost.per}"`);
      if (typeof p.cost.from !== 'boolean') report('cost', '"from" must be true or false');
    }
    if (p.minAge !== null && !isPositive(p.minAge)) report('minAge', 'age must be a positive whole number');
    if (!isYesNoUnknown(p.booking)) report('booking', '"booking" must be true, false or null');
    checkText('hours', p.hours);
    checkText('short', p.short, false);
    checkText('details', p.details);
  } else {
    if (typeof p.ownRoast !== 'boolean') report('ownRoast', '"ownRoast" must be true or false');
    if (!Array.isArray(p.brew) || !p.brew.every(isText)) report('brew', 'brew methods must be a list of texts');
    else if (new Set(p.brew).size !== p.brew.length) report('brew', 'a brew method is listed twice');
    for (const key of ['wifi', 'dogs', 'terrace'] as const)
      if (!isYesNoUnknown(p[key])) report(key, `"${key}" must be true, false or null`);
    checkText('beans', p.beans);
    checkText('laptop', p.laptop);
    checkText('note', p.note);
  }
  return problems;
}
/** Lists what is wrong with the places. An empty list means the data is fine. */
export function findProblems(places: readonly AnyPlace[]): string[] {
  const seen = new Set<string>();
  return places.flatMap((p) => {
    const problems = problemsOf(p).map((x) => x.message);
    if (seen.has(p.slug)) problems.push('slug is used twice');
    seen.add(p.slug);
    return problems.map((text) => `${p.slug || p.name}: ${text}`);
  });
}
export function assertValid<T extends AnyPlace>(places: readonly T[]): readonly T[] {
  const problems = findProblems(places);
  if (problems.length > 0) throw new Error(`Problems in the place data:\n- ${problems.join('\n- ')}`);
  return places;
}
