import type { CostUnit, Fun, Studio } from '@/data/types';
import type { Dict, Lang } from './i18n';

const VAT = 1.27;
export const gross = (amount: number) => Math.round(amount * VAT);

const separators = { hu: '\u00a0', en: ',', de: '.', ru: '\u00a0' } as const satisfies Record<Lang, string>;
export function ft(amount: number, lang: Lang) {
  const separator = separators[lang];
  return String(amount).replace(/\B(?=(\d{3})+$)/g, separator) + '\u00a0Ft';
}
/** What the client pays. Prices listed without VAT get it added. */
export function finalPrice({ price }: Pick<Studio, 'price'>) {
  if (!price) return null;
  return price.vat === 'net' ? gross(price.amount) : price.amount;
}
/** Price for sorting and filtering. Session prices are not comparable with hourly ones. */
export const hourly = (s: Pick<Studio, 'price'>) => (s.price?.per === 'hour' ? finalPrice(s) : null);

function minimumText(hours: number | null, d: Dict) {
  if (hours === null) return null;
  return hours === 1 ? d.hour1 : d.hoursMin.replace('{n}', String(hours));
}
export function priceLabel(s: Pick<Studio, 'price' | 'minHours'>, d: Dict, lang: Lang) {
  const final = finalPrice(s);
  if (final === null || !s.price) return { big: d.unknown, note: '' };
  if (s.price.per === 'session30') return { big: `${d.from} ${ft(final, lang)}`, note: d.session };
  const vat = { net: d.withVat, gross: d.final, unknown: d.vatUnknown }[s.price.vat];
  return { big: ft(final, lang), note: [vat, minimumText(s.minHours, d)].filter(Boolean).join(', ') };
}

const units = {
  visit: 'perVisit',
  person: 'perPerson',
  personHour: 'perPersonHour',
  hour: 'perHour',
  laneHour: 'perLane',
  package: 'perPackage',
  token: 'perToken',
} as const satisfies Record<CostUnit, keyof Dict>;
/** Entertainment venues charge for different things, so the unit is always named. */
export function costLabel({ cost }: Pick<Fun, 'cost'>, d: Dict, lang: Lang) {
  if (!cost) return { big: d.unknown, note: '' };
  const amount = ft(cost.amount, lang);
  return { big: cost.from ? `${d.from} ${amount}` : amount, note: d[units[cost.per]] };
}
