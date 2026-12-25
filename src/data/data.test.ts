import { describe, expect, it } from 'vitest';
import { cafes } from './cafes';
import { fun } from './fun';
import { studios } from './studios';
import type { Fun, Studio } from './types';
import { assertValid, findProblems } from './validate';

const good = studios.find((s) => s.slug === 'pixel-room') as Studio;

describe('place data', () => {
  it('has no problems', () => {
    expect(findProblems(studios)).toEqual([]);
    expect(findProblems(cafes)).toEqual([]);
    expect(findProblems(fun)).toEqual([]);
  });
  it.each<[string, Partial<Studio>, string]>([
    ['unknown district', { district: 'XXIX' }, 'unknown district'],
    ['swapped coordinates', { lat: 19.15, lng: 47.48 }, 'outside Budapest'],
    ['half of the coordinates', { lng: null }, 'only one coordinate'],
    ['bad slug', { slug: 'Pixel Room' }, 'bad slug'],
    ['impossible date', { checked: '2026-13-40' }, 'bad date'],
    ['plain http link', { website: 'http://pixelroom.hu' }, 'bad link'],
    ['missing translation', { short: { ...good.short, hu: ' ' } }, 'empty text in "hu"'],
    ['zero price', { price: { amount: 0, vat: 'net', per: 'hour' } }, 'price must be'],
  ])('reports: %s', (_name, change, message) => {
    expect(findProblems([{ ...good, ...change }]).join()).toContain(message);
  });
  it.each<[string, object, string]>([
    ['no activity', { activities: [] }, 'at least one known activity'],
    ['unknown activity', { activities: ['chess'] }, 'at least one known activity'],
    ['unknown price unit', { cost: { amount: 100, per: 'day', from: false } }, 'unknown price unit'],
    ['a town together with a district', { town: 'Budaörs', district: 'XI' }, 'excludes a district'],
  ])('reports: %s', (_name, change, message) => {
    expect(findProblems([{ ...(fun[0] as Fun), ...change } as Fun]).join()).toContain(message);
  });
  it('reports duplicates and stops the build', () => {
    expect(() => assertValid([good, good])).toThrow('used twice');
  });
});
