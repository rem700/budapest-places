'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { cafes } from '@/data/cafes';
import type { Cafe } from '@/data/types';
import { dict, type Lang } from '@/lib/i18n';
import { BUDA, brewText, extras, ker } from '@/lib/format';

export const cafeTests: Record<string, (c: Cafe) => boolean> = {
  own: (c) => c.ownRoast, v60: (c) => c.brew.includes('V60'), wifi: (c) => c.wifi === true, dogs: (c) => c.dogs === true,
  buda: (c) => c.district !== null && BUDA.includes(c.district),
};
export function CafeList({ lang }: { lang: Lang }) {
  const d = dict[lang];
  const [on, setOn] = useState<string[]>([]);
  const [district, setDistrict] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setOn((q.get('f') ?? '').split(',').filter((k) => k in cafeTests));
    setDistrict(q.get('d') ?? '');
  }, []);
  const rows = useMemo(() => cafes.filter((c) => on.every((k) => cafeTests[k](c)) && (!district || c.district === district)), [on, district]);
  const labels = { own: d.fOwn, v60: d.fV60, wifi: d.fWifi, dogs: d.fDogs, buda: d.fBuda };
  return (
    <div className="green">
      <div className="filters">
        {district && <button className="chip" aria-pressed onClick={() => setDistrict('')}>{district}. ker. ×</button>}
        {Object.entries(labels).map(([k, t]) => (
          <button key={k} className="chip" aria-pressed={on.includes(k)} onClick={() => setOn(on.includes(k) ? on.filter((x) => x !== k) : [...on, k])}>{t}</button>
        ))}
      </div>
      <p className="count" aria-live="polite">{d.found}: {rows.length} {d.of} {cafes.length}</p>
      <ul className="cards">
        {rows.map((c) => (
          <li key={c.slug} className="card">
            <p className="sm"><strong>{ker(c.district, d)}, {c.address}</strong></p>
            <h2><Link href={`/${lang}/coffee/${c.slug}/`}>{c.name}</Link></h2>
            <dl className="facts">
              <dt>{d.beans}</dt><dd><strong>{c.beans?.[lang] ?? d.unknown}</strong></dd>
              <dt>{d.brew}</dt><dd>{brewText(c, lang) || d.unknown}</dd>
              <dt>{d.extra}</dt><dd>{extras(c, d, lang) || c.note?.[lang] || d.unknown}</dd>
            </dl>
          </li>
        ))}
      </ul>
      {rows.length === 0 && <div className="emptybox"><p>{d.empty}</p><button className="btn dark" onClick={() => { setOn([]); setDistrict(''); }}>{d.reset}</button></div>}
    </div>
  );
}
