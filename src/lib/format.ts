import type { Studio, Cafe } from '@/data/types';
import { brewNames, type D, type Lang } from './i18n';

export const VAT = 1.27;
export const gross = (n: number) => Math.round(n * VAT);
export const ft = (n: number, lang: Lang) =>
  String(n).replace(/\B(?=(\d{3})+$)/g, lang === 'en' ? ',' : '\u00a0') + '\u00a0Ft';
export const finalPrice = (s: Studio) =>
  s.price ? (s.price.vat === 'net' ? gross(s.price.amount) : s.price.amount) : null;
export const hourly = (s: Studio) => (s.price?.per === 'hour' ? finalPrice(s) : null);
export const minText = (n: number | null, d: D) =>
  n === null ? null : n === 1 ? d.hour1 : d.hoursMin.replace('{n}', String(n));

export function priceLabel(s: Studio, d: D, lang: Lang) {
  const p = finalPrice(s);
  if (p === null || !s.price) return { big: d.unknown, note: '' };
  if (s.price.per === 'session30') return { big: `${d.from} ${ft(p, lang)}`, note: d.session };
  const vat = { net: d.withVat, gross: d.final, unknown: d.vatUnknown }[s.price.vat];
  return { big: ft(p, lang), note: [vat, minText(s.minHours, d)].filter(Boolean).join(', ') };
}
export const ker = (r: string | null, d: D) => (r ? `${r}. ker.` : d.address);
export const brewText = (c: Cafe, lang: Lang) => c.brew.map((b) => brewNames[b]?.[lang] ?? b).join(', ');
export function extras(c: Cafe, d: D, lang: Lang) {
  return [c.wifi && 'Wi-Fi', c.laptop && `${d.laptop}: ${c.laptop[lang]}`, c.dogs && d.dogsOk, c.terrace && d.terrace]
    .filter(Boolean)
    .join(', ');
}
export const BUDA = ['I', 'II', 'III', 'XI', 'XII', 'XXII'];
export const routeUrl = (name: string, address: string) =>
  'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(`${name}, ${address}, Budapest`);
export const districtNames: Record<string, string> = {
  I: 'Budavár',
  II: 'Rózsadomb',
  III: 'Óbuda',
  IV: 'Újpest',
  V: 'Belváros',
  VI: 'Terézváros',
  VII: 'Erzsébetváros',
  VIII: 'Józsefváros',
  IX: 'Ferencváros',
  X: 'Kőbánya',
  XI: 'Újbuda',
  XII: 'Hegyvidék',
  XIII: 'Angyalföld',
};
export const order = Object.keys(districtNames);
