import type { Lang } from './i18n';

export type Point = [lat: number, lng: number];

const EARTH_KM = 6371;
/** Straight-line distance. A flat approximation is precise enough inside one city. */
export function distanceKm(a: Point, b: Point) {
  const rad = Math.PI / 180;
  const x = (b[1] - a[1]) * rad * Math.cos(((a[0] + b[0]) / 2) * rad);
  const y = (b[0] - a[0]) * rad;
  return Math.hypot(x, y) * EARTH_KM;
}
export function formatDistance(km: number, lang: Lang, units: { m: string; km: string }) {
  if (km < 0.975) return `${Math.max(50, Math.round(km * 20) * 50)} ${units.m}`;
  return `${km.toFixed(1).replace('.', lang === 'en' ? '.' : ',')} ${units.km}`;
}
export function currentPosition(): Promise<Point> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error('Geolocation is not available'));
    navigator.geolocation.getCurrentPosition((p) => resolve([p.coords.latitude, p.coords.longitude]), reject, {
      timeout: 10_000,
    });
  });
}
