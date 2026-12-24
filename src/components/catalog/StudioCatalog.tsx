'use client';
import { PageLink } from '@/components/PageLink';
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
      order={(rows, desc) => [...rows].sort(byPrice(desc))}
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
              <PageLink href={s.href}>{s.name}</PageLink>
            </h2>
            <p>{s.summary}</p>
            {s.has.length > 0 && (
              <ul className="has">
                {s.has.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="pr">
            <strong>{s.price}</strong>
            <span>{s.priceNote}</span>
          </div>
        </li>
      )}
    />
  );
}
