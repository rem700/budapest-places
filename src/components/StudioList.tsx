'use client';
import Link from 'next/link';
import { Suspense, useMemo } from 'react';
import { studios } from '@/data/studios';
import type { Studio } from '@/data/types';
import { dict, type Lang } from '@/lib/i18n';
import { hourly, ker, priceLabel } from '@/lib/format';
import { Plate } from './Shell';
import { type Filters, noFilters, useCatalogFilters } from './useCatalogFilters';

export const studioTests: Record<string, (s: Studio) => boolean> = {
  light: (s) => s.daylight === true,
  pets: (s) => s.pets === true,
  hour: (s) => s.minHours === 1,
  cheap: (s) => (hourly(s) ?? Infinity) <= 13000,
};
const keys = Object.keys(studioTests);
const districts = [...new Set(studios.flatMap((x) => x.district ?? []))];

// The full list is prerendered as the fallback, filters from the address are applied in the browser
export function StudioList({ lang }: { lang: Lang }) {
  return (
    <Suspense fallback={<View lang={lang} filters={noFilters} setFilters={() => {}} />}>
      <Filtered lang={lang} />
    </Suspense>
  );
}
function Filtered({ lang }: { lang: Lang }) {
  const [filters, setFilters] = useCatalogFilters(keys, districts);
  return <View lang={lang} filters={filters} setFilters={setFilters} />;
}
function View({ lang, filters, setFilters }: { lang: Lang; filters: Filters; setFilters: (f: Filters) => void }) {
  const d = dict[lang];
  const { on, district, desc } = filters;
  const rows = useMemo(
    () =>
      studios
        .filter((s) => on.every((k) => studioTests[k]?.(s)) && (!district || s.district === district))
        .sort((a, b) => {
          const x = hourly(a),
            y = hourly(b);
          if (x === null || y === null) return x === y ? 0 : x === null ? 1 : -1;
          return desc ? y - x : x - y;
        }),
    [on, desc, district],
  );
  const labels = { light: d.fLight, pets: d.fPets, hour: d.fHour, cheap: d.fCheap };
  return (
    <>
      <div className="filters">
        {district && (
          <button className="chip" aria-pressed onClick={() => setFilters({ ...filters, district: '' })}>
            {district}. ker. ×
          </button>
        )}
        {Object.entries(labels).map(([k, t]) => (
          <button
            key={k}
            className="chip"
            aria-pressed={on.includes(k)}
            onClick={() => setFilters({ ...filters, on: on.includes(k) ? on.filter((x) => x !== k) : [...on, k] })}
          >
            {t}
          </button>
        ))}
        <label className="sel">
          {d.sort}
          <select value={desc ? 'd' : 'c'} onChange={(e) => setFilters({ ...filters, desc: e.target.value === 'd' })}>
            <option value="c">{d.cheap}</option>
            <option value="d">{d.dear}</option>
          </select>
        </label>
      </div>
      <p className="count" aria-live="polite">
        {d.found}: {rows.length} {d.of} {studios.length}
      </p>
      <ul className="list">
        {rows.map((s) => {
          const p = priceLabel(s, d, lang);
          return (
            <li key={s.slug} className="item">
              <Plate top={ker(s.district, d)} name={s.address ?? d.unknown} />
              <div className="mid">
                <h2>
                  <Link href={`/${lang}/studios/${s.slug}/`}>{s.name}</Link>
                </h2>
                <p>{s.short[lang]}</p>
              </div>
              <div className="pr">
                <div className="big">{p.big}</div>
                <div className="sm">{p.note}</div>
              </div>
            </li>
          );
        })}
      </ul>
      {rows.length === 0 && (
        <div className="emptybox">
          <p>{d.empty}</p>
          <button className="btn dark" onClick={() => setFilters({ ...noFilters, desc: filters.desc })}>
            {d.reset}
          </button>
        </div>
      )}
    </>
  );
}
