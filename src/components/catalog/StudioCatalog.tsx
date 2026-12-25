'use client';
import { byPrice } from '@/lib/filters';
import type { Dict } from '@/lib/i18n';
import type { StudioRow } from '@/lib/places';
import { Catalog, type CatalogProps, type CatalogTexts } from './Catalog';
import { PlaceRow } from './PlaceRow';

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
      renderRow={(s) => <PlaceRow key={s.href} row={s} />}
    />
  );
}
