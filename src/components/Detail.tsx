import { PageLink } from '@/components/PageLink';
import type { Cafe, Studio } from '@/data/types';
import { districtLabel, routeUrl } from '@/lib/places';
import type { Dict, Lang } from '@/lib/i18n';
import { Plate } from './Plate';

export function Top({ p, d }: { p: Studio | Cafe; d: Dict }) {
  return (
    <div className="top">
      <h1>{p.name}</h1>
      <Plate top={districtLabel(p.district, d)} name={p.address ?? d.unknown} />
    </div>
  );
}
export function Buttons({ p, d, lang, kind }: { p: Studio | Cafe; d: Dict; lang: Lang; kind: 'studios' | 'coffee' }) {
  const main = kind === 'studios' ? 'btn dark' : 'btn white';
  return (
    <>
      {p.website && (
        <a className={main} href={p.website} target="_blank" rel="noopener">
          {d.toSite}
        </a>
      )}
      {p.phone && (
        <a className="btn" href={'tel:' + p.phone.replace(/\s/g, '')}>
          {p.phone}
        </a>
      )}
      {p.address && (
        <a className={p.website ? 'btn' : main} href={routeUrl(p.name, p.address)} target="_blank" rel="noopener">
          {d.route}
        </a>
      )}
      {p.lat && (
        <PageLink className="btn" href={`/${lang}/map/?p=${kind}/${p.slug}`}>
          {d.showOnMap}
        </PageLink>
      )}
    </>
  );
}
export function Source({ p, d, lang }: { p: Studio | Cafe; d: Dict; lang: Lang }) {
  const date = new Intl.DateTimeFormat(lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(new Date(p.checked))
    .replace(/\.$/, ''); // Hungarian dates already end with a dot
  return (
    <p className="src">
      {p.sources.length > 0 ? (
        <>
          {`${d.sources}: `}
          {p.sources.map((s, i) => (
            <span key={s.url}>
              {i > 0 && ', '}
              <a href={s.url} rel="noopener">
                {s.label}
              </a>
            </span>
          ))}
          {`, ${d.checked}: ${date}. `}
        </>
      ) : (
        d.noSource + ' '
      )}
      {p.visited ? d.visited : d.notVisited}
    </p>
  );
}
