import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import type { Activity, AnyPlace, Cafe, Fun, Studio } from '@/data/types';
import { districtNames, districtOrder } from './districts';
import type { Lang } from './i18n';
import { districtTexts, type NamedTopic, topicTexts } from './i18n/topics';
import type { Section } from './sections';

/** A page for one kind of place or one district. People search for these, not for a filter of the catalogue. */
export type Topic = {
  slug: string;
  section: Section;
  /** Value of the catalogue filter or district that the page replaces in links */
  filter?: string;
  district?: string;
  slugs: ReadonlySet<string>;
  text: (lang: Lang) => { h1: string; lead: string };
};

// A page with one place would only repeat the page of that place
const MIN_PLACES = 2;
const MIN_IN_DISTRICT = { studios: 3, coffee: 5 };

const pickSlugs = <T extends AnyPlace>(places: readonly T[], test: (p: T) => boolean) =>
  new Set(places.filter(test).map((p) => p.slug));
const named = (slug: NamedTopic, section: Section, slugs: Set<string>, filter?: string): Topic => ({
  slug,
  section,
  slugs,
  filter,
  text: (lang) => topicTexts[slug][lang],
});
const activity = (slug: NamedTopic, key: Activity) =>
  named(
    slug,
    'fun',
    pickSlugs<Fun>(fun, (f) => f.activities.includes(key)),
    key,
  );

function byDistrict(section: 'studios' | 'coffee', places: readonly AnyPlace[]): Topic[] {
  return districtOrder.flatMap((district, i) => {
    const slugs = pickSlugs(places, (p) => p.district === district);
    if (slugs.size < MIN_IN_DISTRICT[section]) return [];
    // "Első" (I) and "ötödik" (V) start with a vowel
    const article = district === 'I' || district === 'V' ? 'az' : 'a';
    const fill = (s: string) =>
      s
        .replace('{a}', article)
        .replace('{d}', district)
        .replace('{n}', String(i + 1))
        .replace('{name}', districtNames[district] ?? '');
    return {
      slug: `${section === 'studios' ? 'photo-studios' : 'coffee'}-district-${i + 1}`,
      section,
      slugs,
      district,
      text: (lang) => {
        const { h1, lead } = districtTexts[section][lang];
        return { h1: fill(h1), lead: fill(lead) };
      },
    };
  });
}

export const topics: readonly Topic[] = [
  named(
    'daylight-photo-studios',
    'studios',
    pickSlugs<Studio>(studios, (s) => s.daylight === true),
    'light',
  ),
  named(
    'pet-friendly-photo-studios',
    'studios',
    pickSlugs<Studio>(studios, (s) => s.pets === true),
    'pets',
  ),
  ...byDistrict('studios', studios),
  named(
    'coffee-roasters',
    'coffee',
    pickSlugs<Cafe>(cafes, (c) => c.ownRoast),
    'own',
  ),
  named(
    'dog-friendly-coffee',
    'coffee',
    pickSlugs<Cafe>(cafes, (c) => c.dogs === true),
    'dogs',
  ),
  named(
    'laptop-friendly-coffee',
    'coffee',
    pickSlugs<Cafe>(cafes, (c) => c.laptop !== null),
  ),
  ...byDistrict('coffee', cafes),
  activity('arcades', 'arcade'),
  activity('rage-rooms', 'rage'),
  activity('archery', 'archery'),
  activity('axe-throwing', 'axes'),
  activity('knife-throwing', 'knives'),
  activity('darts', 'darts'),
].filter((t) => t.slugs.size >= MIN_PLACES);

export const topicsOf = (section: Section) => topics.filter((t) => t.section === section);
export const topicsWith = (section: Section, slug: string) => topicsOf(section).filter((t) => t.slugs.has(slug));

/** The topic page where there is one, otherwise the catalogue with a filter. */
export function topicPath(section: Section, by: { filter: string } | { district: string }) {
  const [key, value] = Object.entries(by)[0] as ['filter' | 'district', string];
  const topic = topicsOf(section).find((t) => t[key] === value);
  return topic ? `${topic.slug}/` : `${section}/?${key === 'filter' ? 'f' : 'd'}=${value}`;
}
