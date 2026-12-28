import { Fragment } from 'react';
import { PageLink } from '@/components/PageLink';
import type { Dict } from '@/lib/i18n';
import type { CafeRow } from '@/lib/places';

export type CafeTexts = Pick<Dict, 'beans' | 'brew' | 'extra'>;

export function CafeCard({ row: c, texts }: { row: CafeRow; texts: CafeTexts }) {
  const facts = (['beans', 'brew', 'extra'] as const).filter((k) => c[k]);
  return (
    <li className={c.ownRoast ? 'card own' : 'card'}>
      <h2>
        <PageLink href={c.href}>{c.name}</PageLink>
      </h2>
      <p>{c.address}</p>
      <dl className="facts">
        {facts.map((k) => (
          <Fragment key={k}>
            <dt>{texts[k]}</dt>
            <dd>{k === 'beans' ? <strong>{c[k]}</strong> : c[k]}</dd>
          </Fragment>
        ))}
      </dl>
    </li>
  );
}
