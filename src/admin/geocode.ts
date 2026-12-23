import type { Point } from '@/lib/geo';
import { districtFromPostcode } from './place';

type Found = { lat: string; lon: string; address?: { postcode?: string } };

/** Looks an address up in OpenStreetMap. Called only by a button: the service does not allow search while typing. */
export async function findAddress(address: string): Promise<{ at: Point; district: string | null } | null> {
  const query = new URLSearchParams({
    street: address,
    city: 'Budapest',
    countrycodes: 'hu',
    format: 'jsonv2',
    addressdetails: '1',
    limit: '1',
  });
  const response = await fetch(`https://nominatim.openstreetmap.org/search?${query}`);
  if (!response.ok) throw new Error(`Nominatim answered ${response.status}`);
  const [first] = (await response.json()) as Found[];
  if (!first) return null;
  const round = (s: string) => Number(Number(s).toFixed(5));
  return { at: [round(first.lat), round(first.lon)], district: districtFromPostcode(first.address?.postcode) };
}
