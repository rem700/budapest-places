import type { Point } from '@/lib/geo';

type Station = { name: string; at: Point };
export const centre: Station = { name: 'Deák Ferenc tér', at: [47.4975, 19.0546] };
export const stations: readonly Station[] = [
  centre,
  { name: 'Keleti', at: [47.5002, 19.0825] },
  { name: 'Széll Kálmán tér', at: [47.507, 19.0245] },
  { name: 'Móricz Zsigmond körtér', at: [47.4775, 19.047] },
];
