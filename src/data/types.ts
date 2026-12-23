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
  checked: string; // when the data was checked, YYYY-MM-DD
  visited: boolean; // we have been there
};
export type Studio = Base & {
  // net: without VAT, gross: final, unknown: the website does not say
  price: { amount: number; vat: 'net' | 'gross' | 'unknown'; per: 'hour' | 'session30' } | null;
  minHours: number | null;
  daylight: boolean | null;
  pets: boolean | null;
  short: Text;
  details?: Text;
  petsNote?: Text;
  rates?: { room: Text; day: number; off: number }[]; // prices without VAT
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
