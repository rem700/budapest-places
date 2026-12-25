import { describe, expect, it } from 'vitest';
import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import { dict, langs } from './i18n';
import { cafeFilters, cafeRows, funFilters, funRows, mapPlaces, routeUrl, studioFilters, studioRows } from './places';

// Facts a coffee shop card leaves out while they are unknown, and the optional note of a studio.
const mayBeEmpty = ['priceNote', 'beans', 'brew', 'extra'];

describe.each(langs)('rows in %s', (lang) => {
  const d = dict[lang];
  it('cover every place and leave no text empty', () => {
    expect(studioRows(d, lang)).toHaveLength(studios.length);
    expect(cafeRows(d, lang)).toHaveLength(cafes.length);
    expect(funRows(d, lang)).toHaveLength(fun.length);
    for (const row of [...studioRows(d, lang), ...funRows(d, lang), ...cafeRows(d, lang), ...mapPlaces(d, lang)])
      for (const [key, value] of Object.entries(row))
        if (!mayBeEmpty.includes(key)) expect(value, `${row.name}.${key}`).not.toBe('');
  });
});
it('every filter finds something', () => {
  for (const f of studioFilters) expect(studios.some(f.test), f.key).toBe(true);
  for (const f of funFilters) expect(fun.some(f.test), f.key).toBe(true);
  for (const f of cafeFilters) expect(cafes.some(f.test), f.key).toBe(true);
});
it('directions lead to the right town', () => {
  expect(routeUrl({ name: 'A', address: 'B u. 1' })).toContain(encodeURIComponent('A, B u. 1, Budapest'));
  expect(routeUrl({ name: 'A', address: 'B u. 1', town: 'Budaörs' })).toContain(encodeURIComponent('B u. 1, Budaörs'));
});
