'use client';
import type { FunRow } from '@/lib/places';
import { Catalog, type CatalogProps } from './Catalog';
import { PlaceRow } from './PlaceRow';

/** The filters are kinds of entertainment, so two of them together show both kinds. */
export function FunCatalog(props: CatalogProps<FunRow>) {
  return (
    <div className="red">
      <Catalog {...props} any listClass="list" renderRow={(row) => <PlaceRow key={row.href} row={row} />} />
    </div>
  );
}
