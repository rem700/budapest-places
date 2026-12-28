import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import type { Lang } from './i18n';
import { type Answer, type GuideKey, guides } from './i18n/guides';
import { ft, hourly } from './price';

/** Questions and answers for a section or a topic page, with numbers of the places on that page. */
export function guideFor(key: string, lang: Lang, slugs?: ReadonlySet<string>): readonly Answer[] {
  if (!(key in guides)) return [];
  const here = (p: { slug: string }) => !slugs || slugs.has(p.slug);
  const rented = studios.filter(here);
  const prices = [
    ...rented.flatMap((s) => hourly(s) ?? []),
    ...(slugs ? fun.filter(here).flatMap((f) => f.cost?.amount ?? []) : []),
  ];
  const values: Record<string, string | number> = {
    min: ft(Math.min(...prices), lang),
    max: ft(Math.max(...prices), lang),
    withMin: rented.filter((s) => (s.minHours ?? 1) > 1).length,
    roasters: cafes.filter((c) => c.ownRoast).length,
  };
  const fill = (text: string) => text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
  return guides[key as GuideKey][lang].map(([question, answer]) => [fill(question), fill(answer)]);
}
