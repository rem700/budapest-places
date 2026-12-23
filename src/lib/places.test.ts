import { describe, expect, it } from 'vitest';
import { cafes } from '@/data/cafes';
import { studios } from '@/data/studios';
import { dict, langs } from './i18n';
import { cafeFilters, cafeRows, mapPlaces, studioFilters, studioRows } from './places';

describe.each(langs)('rows in %s', (lang) => {
  const d = dict[lang];
  it('cover every place and leave no text empty', () => {
    expect(studioRows(d, lang)).toHaveLength(studios.length);
    expect(cafeRows(d, lang)).toHaveLength(cafes.length);
    for (const row of [...studioRows(d, lang), ...cafeRows(d, lang), ...mapPlaces(d, lang)])
      for (const [key, value] of Object.entries(row))
        if (key !== 'priceNote') expect(value, `${row.name}.${key}`).not.toBe('');
  });
});
it('every filter finds something', () => {
  for (const f of studioFilters) expect(studios.some(f.test), f.key).toBe(true);
  for (const f of cafeFilters) expect(cafes.some(f.test), f.key).toBe(true);
});
