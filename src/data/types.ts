import type { Lang } from '@/lib/i18n';
export type Text = Record<Lang, string>;
type Base = {
  slug: string;
  name: string;
  district: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  website: string | null;
  phone?: string;
  sources: { label: string; url: string }[];
  checked: string; // когда проверяли данные, ГГГГ-ММ-ДД
  visited: boolean; // были лично
};
export type Studio = Base & {
  // net: без НДС, gross: итоговая, unknown: сайт не уточняет
  price: { amount: number; vat: 'net' | 'gross' | 'unknown'; per: 'hour' | 'session30' } | null;
  minHours: number | null;
  daylight: boolean | null;
  pets: boolean | null;
  short: Text;
  details?: Text;
  petsNote?: Text;
  rates?: { room: Text; day: number; off: number }[]; // цены без НДС
};
export type Cafe = Base & {
  beans: Text | null;
  ownRoast: boolean;
  brew: string[];
  wifi: boolean | null;
  laptop: Text | null;
  dogs: boolean | null;
  terrace: boolean | null;
  note?: Text;
};
