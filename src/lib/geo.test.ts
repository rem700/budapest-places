import { describe, expect, it } from 'vitest';
import { distanceKm, formatDistance, type Point } from './geo';

const deak: Point = [47.4975, 19.0546];
const keleti: Point = [47.5002, 19.0825];

describe('distance', () => {
  it('matches the map', () => {
    expect(distanceKm(deak, keleti)).toBeCloseTo(2.12, 1);
    expect(distanceKm(deak, deak)).toBe(0);
    expect(distanceKm(deak, keleti)).toBeCloseTo(distanceKm(keleti, deak), 10);
  });
  it('is rounded to what a walker needs', () => {
    const units = { m: 'm', km: 'km' };
    expect(formatDistance(0.01, 'en', units)).toBe('50 m');
    expect(formatDistance(0.33, 'en', units)).toBe('350 m');
    expect(formatDistance(0.98, 'en', units)).toBe('1.0 km');
    expect(formatDistance(2.12, 'ru', units)).toBe('2,1 km');
  });
});
