import { describe, expect, it } from 'vitest';
import { guideFor } from './guide';
import { langs } from './i18n';
import { guides } from './i18n/guides';
import { sections } from './sections';
import { topics } from './topics';

describe('guides', () => {
  it('fill in every number in every language', () => {
    for (const lang of langs) {
      for (const key of sections)
        expect(guideFor(key, lang).flat().join(), key).not.toMatch(/[{}]|undefined|NaN|Infinity/);
      for (const t of topics) {
        expect(guideFor(t.slug, lang, t.slugs).flat().join(), t.slug).not.toMatch(/[{}]|undefined|NaN|Infinity/);
      }
    }
  });
  it('have the same number of answers in every language', () => {
    for (const guide of Object.values(guides)) {
      expect(new Set(langs.map((l) => guide[l].length)).size).toBe(1);
    }
  });
  it('use prices of the places on the page', () => {
    const rage = topics.find((t) => t.slug === 'rage-rooms')!;
    expect(guideFor('rage-rooms', 'en', rage.slugs)[1]![1]).toContain('34,000');
  });
});
