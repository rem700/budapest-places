import Link from 'next/link';
import type { Cafe, Studio } from '@/data/types';
import { ker, routeUrl } from '@/lib/format';
import type { D, Lang } from '@/lib/i18n';
import { Plate } from './Shell';

export function Top({ p, d }: { p: Studio | Cafe; d: D }) {
  return (
    <div className="top">
      <h1>{p.name}</h1>
      <Plate top={ker(p.district, d)} name={p.address ?? d.unknown} />
    </div>
  );
}
export function Buttons({ p, d, lang, kind }: { p: Studio | Cafe; d: D; lang: Lang; kind: 'studios' | 'coffee' }) {
  const main = kind === 'studios' ? 'btn dark' : 'btn white';
  const line = 'btn';
  const st = kind === 'coffee' ? { borderColor: '#fff' } : undefined;
  return (
    <>
      {p.website && (
        <a className={main} href={p.website} target="_blank" rel="noopener">
          {d.toSite}
        </a>
      )}
      {p.phone && (
        <a className={line} style={st} href={'tel:' + p.phone.replace(/\s/g, '')}>
          {p.phone}
        </a>
      )}
      {p.address && (
        <a
          className={p.website ? line : main}
          style={p.website ? st : undefined}
          href={routeUrl(p.name, p.address)}
          target="_blank"
          rel="noopener"
        >
          {d.route}
        </a>
      )}
      {p.lat && (
        <Link className={line} style={st} href={`/${lang}/map/?p=${kind}/${p.slug}`}>
          {d.showOnMap}
        </Link>
      )}
    </>
  );
}
export function Source({ p, d, lang }: { p: Studio | Cafe; d: D; lang: Lang }) {
  const date = new Intl.DateTimeFormat(lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(p.checked));
  return (
    <p className="src">
      {p.sources.length > 0 ? (
        <>
          {d.sources}:{' '}
          {p.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ', '}
              <a href={s.url} rel="noopener">
                {s.label}
              </a>
            </span>
          ))}
          , {d.checked}: {date.replace(/\.$/, '')}.{' '}
        </>
      ) : (
        d.noSource + ' '
      )}
      {p.visited ? d.visited : d.notVisited}
    </p>
  );
}
