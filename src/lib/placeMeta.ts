import type { Cafe, Fun, Studio } from '@/data/types';
import type { Dict, Lang } from './i18n';
import { activityText, areaName, brewText } from './places';
import { costLabel, priceLabel } from './price';

// Titles and descriptions for search results: what the place is, where it is and the facts we know.
type Snippet = { title: string; description: string };
const sentences = (...parts: (string | false | null | undefined)[]) =>
  parts
    .filter((x) => typeof x === 'string' && x !== '')
    .map((x) => String(x).replace(/\.?$/, '.'))
    .join(' ');

export function studioSnippet(s: Studio, d: Dict, lang: Lang): Snippet {
  const area = areaName(s, d);
  const price = priceLabel(s, d, lang);
  return {
    title: d.studioIn.replace('{name}', s.name).replace('{area}', area),
    description: sentences(
      s.short[lang],
      s.price && `${d.price}: ${price.big}${s.price.vat === 'unknown' ? '' : ` ${price.note}`}`,
      s.address ?? area,
    ),
  };
}
export function cafeSnippet(c: Cafe, d: Dict, lang: Lang): Snippet {
  const area = areaName(c, d);
  const brew = brewText(c, lang);
  return {
    title: d.cafeIn.replace('{name}', c.name).replace('{area}', area),
    description: sentences(
      [d.coffeeTitle, c.address, area].filter(Boolean).join(', '),
      c.beans && `${d.beans}: ${c.beans[lang]}`,
      brew && `${d.brew}: ${brew}`,
      c.wifi && d.fWifi,
      c.dogs && d.fDogs,
      c.note?.[lang],
    ),
  };
}
export function funSnippet(f: Fun, d: Dict, lang: Lang): Snippet {
  const area = areaName(f, d);
  const cost = costLabel(f, d, lang);
  return {
    title: `${f.name}: ${activityText(f, d, lang)}, ${area}`,
    description: sentences(
      f.short[lang],
      f.cost && `${d.cost}: ${cost.big} ${cost.note}`,
      f.hours && `${d.hours}: ${f.hours[lang]}`,
      f.address ?? area,
    ),
  };
}
