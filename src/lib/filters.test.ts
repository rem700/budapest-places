import { describe, expect, it } from 'vitest';
import { applyFilters, byPrice, filtersToQuery, noFilters, parseFilters, toggle } from './filters';

const parse = (q: string) => parseFilters(new URLSearchParams(q), ['light', 'pets', 'hour'], ['X', 'XI']);

describe('filters in the address', () => {
  it('survive a round trip', () => {
    const f = { on: ['light', 'pets'], district: 'XI', desc: true };
    expect(filtersToQuery(f)).toBe('?f=light,pets&d=XI&s=desc');
    expect(parse(filtersToQuery(f))).toEqual(f);
  });
  it('leave the address clean when nothing is chosen', () => {
    expect(filtersToQuery(noFilters)).toBe('');
    expect(parse('')).toEqual(noFilters);
  });
  it('ignore unknown values', () => {
    expect(parse('f=nope,pets,<b>&d=ZZ&s=up')).toEqual({ on: ['pets'], district: '', desc: false });
  });
});
describe('filtering and sorting', () => {
  const rows = [
    { name: 'a', tags: ['light'], district: 'X', hourly: null },
    { name: 'b', tags: ['light', 'pets'], district: 'X', hourly: 200 },
    { name: 'c', tags: ['light', 'pets'], district: 'XI', hourly: 100 },
  ];
  const names = (r: { name: string }[]) => r.map((x) => x.name).join('');

  it('can accept any of the chosen filters', () => {
    expect(names(applyFilters(rows, { ...noFilters, on: ['pets', 'hour'] }, true))).toBe('bc');
    expect(names(applyFilters(rows, noFilters, true))).toBe('abc');
  });
  it('needs every chosen filter to match', () => {
    expect(names(applyFilters(rows, { ...noFilters, on: ['light', 'pets'] }))).toBe('bc');
    expect(names(applyFilters(rows, { ...noFilters, on: ['light', 'pets'], district: 'XI' }))).toBe('c');
  });
  it('keeps unknown prices last in both directions', () => {
    expect(names([...rows].sort(byPrice(false)))).toBe('cba');
    expect(names([...rows].sort(byPrice(true)))).toBe('bca');
  });
  it('toggles a filter', () => {
    expect(toggle(['light'], 'pets')).toEqual(['light', 'pets']);
    expect(toggle(['light', 'pets'], 'light')).toEqual(['pets']);
  });
});
