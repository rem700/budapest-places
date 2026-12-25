import { describe, expect, it } from 'vitest';
import type { Studio } from '@/data/types';
import { finalPrice, ft, gross, hourly, priceLabel } from './price';
import { dict } from './i18n';

const studio = (price: Studio['price'], minHours: number | null = null) =>
  ({ price, minHours }) satisfies Pick<Studio, 'price' | 'minHours'>;

describe('prices', () => {
  it('adds 27% VAT and rounds to whole forints', () => {
    expect(gross(6000)).toBe(7620);
    expect(gross(16500)).toBe(20955);
    expect(gross(12990)).toBe(16497);
  });
  it('adds VAT only to prices that come without it', () => {
    expect(finalPrice(studio({ amount: 10000, vat: 'net', per: 'hour' }))).toBe(12700);
    expect(finalPrice(studio({ amount: 10000, vat: 'gross', per: 'hour' }))).toBe(10000);
    expect(finalPrice(studio({ amount: 10000, vat: 'unknown', per: 'hour' }))).toBe(10000);
    expect(finalPrice(studio(null))).toBeNull();
  });
  it('does not compare a session with an hour', () => {
    expect(hourly(studio({ amount: 16490, vat: 'unknown', per: 'session30' }))).toBeNull();
  });
  it('groups thousands by language', () => {
    expect(ft(7620, 'en')).toBe('7,620\u00a0Ft');
    expect(ft(7620, 'de')).toBe('7.620\u00a0Ft');
    expect(ft(1234567, 'hu')).toBe('1\u00a0234\u00a0567\u00a0Ft');
  });
  it('says what is known about VAT and the minimum booking', () => {
    const label = priceLabel(studio({ amount: 6000, vat: 'net', per: 'hour' }, 2), dict.en, 'en');
    expect(label).toEqual({ big: '7,620\u00a0Ft', note: 'incl. VAT, min. 2 hours' });
    expect(priceLabel(studio(null), dict.en, 'en').big).toBe('to be confirmed');
  });
});
