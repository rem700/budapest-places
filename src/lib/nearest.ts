import { distanceKm, type Point } from './geo';

// Kept apart from places.ts so that browsers do not load the full data

export type PlaceKind = 'studio' | 'cafe' | 'fun';
export type MapPlace = {
  key: string; // also the value of ?p= in links to the map
  kind: PlaceKind;
  name: string;
  href: string;
  info: string;
  address: string;
  route: string;
  at: Point | null;
};

/** Places of one kind, nearest first. Places without a point are left out. */
export function nearest(places: MapPlace[], from: Point, kind: PlaceKind, count: number) {
  return places
    .flatMap((p) => (p.at && p.kind === kind ? { ...p, at: p.at, km: distanceKm(from, p.at) } : []))
    .sort((a, b) => a.km - b.km)
    .slice(0, count);
}
