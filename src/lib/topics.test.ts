import { describe, expect, it } from 'vitest';
import { langs } from './i18n';
import { sections } from './sections';
import { topicPath, topics, topicsWith } from './topics';

describe('topics', () => {
  it('have addresses that differ from each other and from the sections', () => {
    const slugs = [...topics.map((t) => t.slug), ...sections, 'map', 'privacy'];
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it('have complete texts and more than one place', () => {
    for (const t of topics) {
      expect(t.slugs.size, t.slug).toBeGreaterThan(1);
      for (const lang of langs) expect(Object.values(t.text(lang)).join(), t.slug).not.toMatch(/[{}]|undefined/);
    }
  });
  it('links lead to a topic page, or to a filter when there is no page', () => {
    expect(topicPath('fun', { filter: 'darts' })).toBe('darts/');
    expect(topicPath('coffee', { district: 'VII' })).toBe('coffee-district-7/');
    expect(topicPath('fun', { district: 'X' })).toBe('fun/?d=X');
    expect(topicsWith('fun', 'fuge-udvar').map((t) => t.slug)).toEqual(['arcades', 'darts']);
  });
});
