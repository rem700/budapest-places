import { describe, expect, it } from 'vitest';
import { cafes } from './cafes';
import { studios } from './studios';
import type { Studio } from './types';
import { assertValid, findProblems } from './validate';

const good = studios.find((s) => s.slug === 'pixel-room') as Studio;

describe('place data', () => {
  it('has no problems', () => {
    expect(findProblems(studios)).toEqual([]);
    expect(findProblems(cafes)).toEqual([]);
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
  it('reports duplicates and stops the build', () => {
    expect(() => assertValid([good, good])).toThrow('used twice');
  });
});
