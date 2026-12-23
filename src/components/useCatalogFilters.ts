'use client';
import { usePathname, useSearchParams } from 'next/navigation';

export type Filters = { on: string[]; district: string; desc: boolean };
export const noFilters: Filters = { on: [], district: '', desc: false };

/** Reads filters from the query string and ignores anything the catalogue does not know. */
export function parseFilters(q: URLSearchParams, keys: readonly string[], districts: readonly string[]): Filters {
  const district = q.get('d') ?? '';
  return {
    on: keys.filter((k) => (q.get('f') ?? '').split(',').includes(k)),
    district: districts.includes(district) ? district : '',
    desc: q.get('s') === 'desc',
  };
}
export function filtersToQuery({ on, district, desc }: Filters): string {
  const parts = [on.length > 0 && `f=${on.join(',')}`, district && `d=${district}`, desc && 's=desc'].filter(Boolean);
  return parts.length > 0 ? `?${parts.join('&')}` : '';
}

/** Filters live in the address, so they survive "back" and can be shared as a link. */
export function useCatalogFilters(keys: readonly string[], districts: readonly string[]) {
  const params = useSearchParams();
  const pathname = usePathname();
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const filters = parseFilters(new URLSearchParams(params.toString()), keys, districts);
  const setFilters = (next: Filters) => window.history.replaceState(null, '', base + pathname + filtersToQuery(next));
  return [filters, setFilters] as const;
}
