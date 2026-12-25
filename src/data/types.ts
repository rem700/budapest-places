import type { Lang } from '@/lib/i18n';
export type Text = Record<Lang, string>;
type Base = {
  slug: string;
  name: string;
  district: string | null;
  town?: string; // only for places just outside Budapest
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
export type Activity = 'arcade' | 'rage' | 'archery' | 'axes' | 'knives' | 'darts';
export type CostUnit = 'visit' | 'person' | 'personHour' | 'hour' | 'laneHour' | 'package' | 'token';
export type Fun = Base & {
  activities: Activity[];
  cost: { amount: number; per: CostUnit; from: boolean } | null; // final price, from: there are dearer options
  minAge: number | null;
  booking: boolean | null; // has to be booked in advance
  hours?: Text;
  short: Text;
  details?: Text;
};
export type AnyPlace = Studio | Cafe | Fun;
