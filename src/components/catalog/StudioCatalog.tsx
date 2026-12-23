'use client';
import Link from 'next/link';
import { byPrice } from '@/lib/filters';
import type { Dict } from '@/lib/i18n';
import type { StudioRow } from '@/lib/places';
import { Plate } from '../Plate';
import { Catalog, type CatalogProps, type CatalogTexts } from './Catalog';

type Texts = CatalogTexts & Pick<Dict, 'sort' | 'cheap' | 'dear'>;

export function StudioCatalog({ texts, ...props }: CatalogProps<StudioRow> & { texts: Texts }) {
  return (
    <Catalog
      {...props}
      texts={texts}
      listClass="list"
      order={(rows, desc) => rows.toSorted(byPrice(desc))}
      controls={(selected, change) => (
        <label className="sel">
          {texts.sort}
          <select
            value={selected.desc ? 'desc' : 'asc'}
            onChange={(e) => {
              const desc = e.target.value === 'desc';
              change((f) => ({ ...f, desc }));
            }}
          >
            <option value="asc">{texts.cheap}</option>
            <option value="desc">{texts.dear}</option>
          </select>
        </label>
      )}
      renderRow={(s) => (
        <li key={s.href} className="item">
          <Plate top={s.districtLabel} name={s.address} />
          <div className="mid">
            <h2>
              <Link href={s.href}>{s.name}</Link>
            </h2>
            <p>{s.summary}</p>
          </div>
          <div className="pr">
            <div className="big">{s.price}</div>
            <div className="sm">{s.priceNote}</div>
          </div>
        </li>
      )}
    />
  );
}
