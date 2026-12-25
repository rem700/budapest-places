import { afterEach, describe, expect, it, vi } from 'vitest';
import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import { problemsOf } from '@/data/validate';
import { applyChange, commitMessage, ConflictError, type Place } from './catalogues';
import { BrokenFileError, fromBase64, readList, toBase64 } from './github';
import { forgetToken, savedToken, saveToken } from './token';
import { districtFromPostcode, newPlace, slugify, tidy } from './place';

const [first, second] = studios as unknown as [Place, Place];

describe('form helpers', () => {
  it('make an address of the page from the name', () => {
    expect(slugify('Kávé Műhely 2.')).toBe('kave-muhely-2');
    expect(slugify('  D1 — Fotóstúdió!')).toBe('d1-fotostudio');
  });
  it('read the district from a postcode', () => {
    expect(districtFromPostcode('1137')).toBe('XIII');
    expect(districtFromPostcode('1011')).toBe('I');
    expect(districtFromPostcode('1239')).toBe('XXIII');
    expect(districtFromPostcode('1007')).toBeNull(); // Margaret Island
    expect(districtFromPostcode('2040')).toBeNull();
  });
  it('do not change places that are already saved', () => {
    for (const p of [...studios, ...cafes, ...fun]) expect(JSON.stringify(tidy(p))).toBe(JSON.stringify(p));
  });
  it('turn empty fields into unknown', () => {
    const cafe = newPlace('cafe', '2026-12-23');
    const p = tidy({ ...cafe, name: ' A ', slug: 'a', address: ' ', phone: '', sources: [{ label: '', url: '' }] });
    expect(p).toMatchObject({ name: 'A', address: null, sources: [] });
    expect(p).not.toHaveProperty('phone');
    expect(problemsOf(p)).toEqual([]);
  });
});
describe('saving', () => {
  it('keeps Hungarian and Russian letters', () => {
    expect(fromBase64(toBase64('Őrült kávé, зерно ☕'))).toBe('Őrült kávé, зерно ☕');
  });
  it('adds, updates and removes one place', () => {
    const renamed = { ...first, name: 'New' };
    expect(applyChange([first], { kind: 'studio', after: second })).toEqual([first, second]);
    expect(applyChange([first, second], { kind: 'studio', before: first, after: renamed })).toEqual([renamed, second]);
    expect(applyChange([first, second], { kind: 'studio', before: first })).toEqual([second]);
    expect(commitMessage({ kind: 'studio', before: first })).toBe('Remove studio Photo King');
  });
  it('does not overwrite changes made by someone else', () => {
    const changed = { ...first, name: 'Changed elsewhere' };
    expect(() => applyChange([changed], { kind: 'studio', before: first, after: first })).toThrow(ConflictError);
    expect(() => applyChange([first], { kind: 'studio', after: first })).toThrow(ConflictError);
    expect(() => applyChange([], { kind: 'studio', before: first })).toThrow(ConflictError);
  });
});

describe('when something is wrong outside', () => {
  afterEach(() => vi.unstubAllGlobals());

  it.each(['[{"slug":', '{"a":1}', '[{"slug":"a"}]', 'null'])('a broken file is reported: %s', async (text) => {
    vi.stubGlobal('fetch', () => Promise.resolve(Response.json({ content: toBase64(text), sha: '1' })));
    await expect(readList('key', 'cafes.json')).rejects.toThrow(BrokenFileError);
  });
  it('blocked browser storage does not break signing in', () => {
    const denied = {
      get localStorage(): Storage {
        throw new Error('denied');
      },
      get sessionStorage(): Storage {
        throw new Error('denied');
      },
    };
    vi.stubGlobal('window', denied);
    expect(() => saveToken('key', true)).not.toThrow();
    expect(savedToken()).toBe('');
    expect(() => forgetToken()).not.toThrow();
  });
});
