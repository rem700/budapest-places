'use client';
import { type ReactNode, Suspense, useState } from 'react';
import { districtNames, districtOrder } from '@/lib/districts';
import { applyFilters, type Filters, noFilters, toggle } from '@/lib/filters';
import type { Dict } from '@/lib/i18n';
import { useCatalogFilters } from './useCatalogFilters';

type Row = { href: string; district: string | null; tags: string[] };
export type CatalogTexts = Pick<Dict, 'found' | 'of' | 'empty' | 'reset' | 'district' | 'anyDistrict' | 'showAll'>;
export type CatalogProps<T extends Row> = {
  rows: T[];
  filters: { key: string; label: string }[];
  texts: CatalogTexts;
};
const FIRST = 30;
type Change = (next: (current: Filters) => Filters) => void;
type ViewProps<T extends Row> = CatalogProps<T> & {
  listClass: string;
  renderRow: (row: T) => ReactNode;
  /** Show rows that match any of the chosen filters, not all of them */
  any?: boolean;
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
  const [showAll, setShowAll] = useState(false);
  return (
    <CatalogView
      {...props}
      selected={selected}
      change={change}
      onShowAll={showAll ? undefined : () => setShowAll(true)}
    />
  );
}
function CatalogView<T extends Row>({
  rows,
  filters,
  texts,
  listClass,
  renderRow,
  any,
  order,
  controls,
  selected,
  change,
  onShowAll,
}: ViewProps<T> & { selected: Filters; change: Change; onShowAll?: () => void }) {
  const found = applyFilters(rows, selected, any);
  const shown = order ? order(found, selected.desc) : found;
  const visible = onShowAll ? shown.slice(0, FIRST) : shown;
  const districts = districtOrder.filter((x) => rows.some((r) => r.district === x));
  return (
    <>
      <div className="filters">
        <label className="sel by-area">
          {texts.district}
          <select
            value={selected.district}
            onChange={(e) => {
              const district = e.target.value;
              change((f) => ({ ...f, district }));
            }}
          >
            <option value="">{texts.anyDistrict}</option>
            {districts.map((x) => (
              <option key={x} value={x}>
                {x}. {districtNames[x]}
              </option>
            ))}
          </select>
        </label>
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
      <ul className={listClass}>{visible.map(renderRow)}</ul>
      {visible.length < shown.length && (
        <button className="btn dark more" onClick={onShowAll}>
          {texts.showAll} ({shown.length})
        </button>
      )}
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
