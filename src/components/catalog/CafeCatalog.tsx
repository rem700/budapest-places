'use client';
import { PageLink } from '@/components/PageLink';
import type { Dict } from '@/lib/i18n';
import type { CafeRow } from '@/lib/places';
import { Catalog, type CatalogProps, type CatalogTexts } from './Catalog';

type Texts = CatalogTexts & Pick<Dict, 'beans' | 'brew' | 'extra'>;

export function CafeCatalog({ texts, ...props }: CatalogProps<CafeRow> & { texts: Texts }) {
  return (
    <div className="green">
      <Catalog
        {...props}
        texts={texts}
        listClass="cards"
        renderRow={(c) => (
          <li key={c.href} className={c.ownRoast ? 'card own' : 'card'}>
            <h2>
              <PageLink href={c.href}>{c.name}</PageLink>
            </h2>
            <p>{c.address}</p>
            <dl className="facts">
              {c.beans && (
                <>
                  <dt>{texts.beans}</dt>
                  <dd>
                    <strong>{c.beans}</strong>
                  </dd>
                </>
              )}
              {c.brew && (
                <>
                  <dt>{texts.brew}</dt>
                  <dd>{c.brew}</dd>
                </>
              )}
              {c.extra && (
                <>
                  <dt>{texts.extra}</dt>
                  <dd>{c.extra}</dd>
                </>
              )}
            </dl>
          </li>
        )}
      />
    </div>
  );
}
