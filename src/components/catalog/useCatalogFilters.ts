import { usePathname, useSearchParams } from 'next/navigation';
import { type Filters, filtersToQuery, parseFilters } from '@/lib/filters';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Filters live in the address, so they survive "back" and can be shared as a link. */
export function useCatalogFilters(keys: readonly string[], districts: readonly string[]) {
  const params = useSearchParams();
  const pathname = usePathname();
  const parse = (query: string) => parseFilters(new URLSearchParams(query), keys, districts);

  // The change starts from the address and not from the last render, so quick clicks do not undo each other
  const change = (next: (current: Filters) => Filters) => {
    const query = filtersToQuery(next(parse(window.location.search)));
    window.history.replaceState(null, '', basePath + pathname + query);
  };
  return [parse(params.toString()), change] as const;
}
