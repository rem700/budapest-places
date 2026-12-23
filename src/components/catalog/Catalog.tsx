'use client';
import { type ReactNode, Suspense } from 'react';
import { applyFilters, type Filters, noFilters, toggle } from '@/lib/filters';
import type { Dict } from '@/lib/i18n';
import { useCatalogFilters } from './useCatalogFilters';

type Row = { href: string; district: string | null; tags: string[] };
export type CatalogTexts = Pick<Dict, 'found' | 'of' | 'empty' | 'reset'>;
export type CatalogProps<T extends Row> = {
  rows: T[];
  filters: { key: string; label: string }[];
  texts: CatalogTexts;
};
type Change = (next: (current: Filters) => Filters) => void;
type ViewProps<T extends Row> = CatalogProps<T> & {
  listClass: string;
  renderRow: (row: T) => ReactNode;
  order?: (rows: T[], desc: boolean) => T[];
  /** Extra controls after the filters, such as sorting */
  controls?: (selected: Filters, change: Change) => ReactNode;
};

/** The full list is prerendered as the fallback. Filters from the address are applied in the browser. */
export function Catalog<T extends Row>(props: ViewProps<T>) {
  return (
    <Suspense fallback={<CatalogView {...props} selected={noFilters} change={() => {}} />}>
      <FilteredCatalog {...props} />
    </Suspense>
  );
}
function FilteredCatalog<T extends Row>(props: ViewProps<T>) {
  const [selected, change] = useCatalogFilters(
    props.filters.map((f) => f.key),
    props.rows.flatMap((r) => r.district ?? []),
  );
  return <CatalogView {...props} selected={selected} change={change} />;
}
function CatalogView<T extends Row>({
  rows,
  filters,
  texts,
  listClass,
  renderRow,
  order,
  controls,
  selected,
  change,
}: ViewProps<T> & { selected: Filters; change: Change }) {
  const found = applyFilters(rows, selected);
  const shown = order ? order(found, selected.desc) : found;
  return (
    <>
      <div className="filters">
        {selected.district && (
          <button className="chip" aria-pressed onClick={() => change((f) => ({ ...f, district: '' }))}>
            {selected.district}. ker. ×
          </button>
        )}
        {filters.map(({ key, label }) => (
          <button
            key={key}
            className="chip"
            aria-pressed={selected.on.includes(key)}
            onClick={() => change((f) => ({ ...f, on: toggle(f.on, key) }))}
          >
            {label}
          </button>
        ))}
        {controls?.(selected, change)}
      </div>
      <p className="count" aria-live="polite">
        {texts.found}: {shown.length} {texts.of} {rows.length}
      </p>
      <ul className={listClass}>{shown.map(renderRow)}</ul>
      {shown.length === 0 && (
        <div className="emptybox">
          <p>{texts.empty}</p>
          <button className="btn dark" onClick={() => change((f) => ({ ...noFilters, desc: f.desc }))}>
            {texts.reset}
          </button>
        </div>
      )}
    </>
  );
}
