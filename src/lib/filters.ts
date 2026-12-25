export type Filters = { on: string[]; district: string; desc: boolean };
export const noFilters: Filters = { on: [], district: '', desc: false };

/** Reads filters from the query string and ignores anything the catalogue does not know. */
export function parseFilters(q: URLSearchParams, keys: readonly string[], districts: readonly string[]): Filters {
  const on = (q.get('f') ?? '').split(',');
  const district = q.get('d') ?? '';
  return {
    on: keys.filter((k) => on.includes(k)),
    district: districts.includes(district) ? district : '',
    desc: q.get('s') === 'desc',
  };
}
export function filtersToQuery({ on, district, desc }: Filters): string {
  const parts = [on.length > 0 && `f=${on.join(',')}`, district && `d=${district}`, desc && 's=desc'].filter(Boolean);
  return parts.length > 0 ? `?${parts.join('&')}` : '';
}
export const toggle = (on: string[], key: string) => (on.includes(key) ? on.filter((k) => k !== key) : [...on, key]);

/** A row has to pass every chosen filter, or at least one of them with `any`. */
export function applyFilters<T extends { tags: string[]; district: string | null }>(
  rows: T[],
  f: Filters,
  any = false,
): T[] {
  const fits = (tags: string[]) =>
    any && f.on.length > 0 ? f.on.some((k) => tags.includes(k)) : f.on.every((k) => tags.includes(k));
  return rows.filter((r) => fits(r.tags) && (!f.district || r.district === f.district));
}
/** Cheapest or most expensive first. Rows without an hourly price always stay at the end. */
export function byPrice(desc: boolean) {
  return (a: { hourly: number | null }, b: { hourly: number | null }) => {
    if (a.hourly === null || b.hourly === null) return Number(a.hourly === null) - Number(b.hourly === null);
    return desc ? b.hourly - a.hourly : a.hourly - b.hourly;
  };
}
