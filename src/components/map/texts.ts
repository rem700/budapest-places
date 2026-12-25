import type { Dict } from '@/lib/i18n';

/** Texts that the map needs in the browser. */
export const mapTexts = [
  'near',
  'nearFrom',
  'places',
  'map',
  'studios',
  'coffee',
  'fun',
  'locate',
  'locating',
  'mapFail',
  'pick',
  'mapPoint',
  'myPlace',
  'geoFail',
  'geoFar',
  'geoNote',
  'showAll',
  'none',
  'noAddress',
  'm',
  'km',
  'route',
  'details',
] as const satisfies (keyof Dict)[];
export type MapTexts = Pick<Dict, (typeof mapTexts)[number]>;
