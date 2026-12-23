import { describe, expect, it } from 'vitest';
import { filtersToQuery, noFilters, parseFilters } from './useCatalogFilters';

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
