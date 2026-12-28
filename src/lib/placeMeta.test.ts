import { describe, expect, it } from 'vitest';
import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import { dict, langs } from './i18n';
import { cafeSnippet, funSnippet, studioSnippet } from './placeMeta';

describe.each(langs)('search snippets in %s', (lang) => {
  const d = dict[lang];
  const snippets = [
    ...studios.map((s) => studioSnippet(s, d, lang)),
    ...cafes.map((c) => cafeSnippet(c, d, lang)),
    ...fun.map((f) => funSnippet(f, d, lang)),
  ];
  it('are all different', () => {
    expect(new Set(snippets.map((s) => s.title)).size).toBe(snippets.length);
    expect(new Set(snippets.map((s) => s.description)).size).toBe(snippets.length);
  });
  it('have no gaps and never promise unknown facts', () => {
    for (const { title, description } of snippets) {
      expect(title + description).not.toMatch(/[{}]|undefined|null|\.\.| ,|, \.|: \./);
      expect(description).not.toContain(d.unknown);
      expect(description.length).toBeGreaterThan(30);
    }
  });
});
