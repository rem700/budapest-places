'use client';
import type { CafeRow } from '@/lib/places';
import { CafeCard, type CafeTexts } from './CafeCard';
import { Catalog, type CatalogProps, type CatalogTexts } from './Catalog';

export function CafeCatalog({ texts, ...props }: CatalogProps<CafeRow> & { texts: CatalogTexts & CafeTexts }) {
  return (
    <div className="green">
      <Catalog
        {...props}
        texts={texts}
        listClass="cards"
        renderRow={(row) => <CafeCard key={row.href} row={row} texts={texts} />}
      />
    </div>
  );
}
