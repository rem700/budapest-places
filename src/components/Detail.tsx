import { Header } from '@/components/Header';
import { PlaceMap } from '@/components/map/PlaceMap';
import { PageLink } from '@/components/PageLink';
import type { Cafe, Studio } from '@/data/types';
import { formatDistance } from '@/lib/geo';
import type { Dict, Lang } from '@/lib/i18n';
import { nearest } from '@/lib/nearest';
import { districtLabel, mapPlaces, routeUrl } from '@/lib/places';
import { Plate } from './Plate';

type Section = 'studios' | 'coffee';
type Place = { p: Studio | Cafe; d: Dict; lang: Lang; section: Section };

/** The coloured top of a place page: name, address and what the visitor came for (`children`). */
export function Top({ p, d, lang, section, children }: Place & { children: React.ReactNode }) {
  return (
    <div className={section === 'studios' ? 'band-soft' : 'band-leaf'}>
      <Header lang={lang} path={`${section}/${p.slug}/`} active={section} />
      <div className="wrap place-top">
        <PageLink className="back" href={`/${lang}/${section}/`}>
          {d.back}
        </PageLink>
        <h1>{p.name}</h1>
        <div className="place-key">
          <Plate top={districtLabel(p.district, d)} name={p.address ?? d.unknown} />
          {children}
        </div>
      </div>
    </div>
  );
}
export function Buttons({ p, d, lang, section }: Place) {
  return (
    <div className="actions">
      {p.website && (
        <a className="btn dark" href={p.website} target="_blank" rel="noopener">
          {d.toSite}
        </a>
      )}
      {p.address && (
        <a className={p.website ? 'btn' : 'btn dark'} href={routeUrl(p.name, p.address)} target="_blank" rel="noopener">
          {d.route}
        </a>
      )}
      {p.phone && (
        <a className="btn" href={'tel:' + p.phone.replace(/\s/g, '')}>
          {p.phone}
        </a>
      )}
      {p.lat !== null && (
        <PageLink className="btn" href={`/${lang}/map/?p=${section}/${p.slug}`}>
          {d.showOnMap}
        </PageLink>
      )}
    </div>
  );
}
/** Coffee next to a studio, studios next to a coffee shop. */
export function Neighbours({ p, d, lang, section }: Place) {
  if (p.lat === null || p.lng === null) return null;
  const at = [p.lat, p.lng] as [number, number];
  const other = section === 'studios' ? 'cafe' : 'studio';
  const list = nearest(mapPlaces(d, lang), at, other, 3);
  return (
    <section className="around">
      <PlaceMap
        kind={section === 'studios' ? 'studio' : 'cafe'}
        name={p.name}
        at={at}
        near={list.map((n) => ({ key: n.key, name: n.name, at: n.at }))}
        fail={d.mapFail}
      />
      <div className={other === 'cafe' ? 'band-g' : 'band-y'}>
        <h2>{other === 'cafe' ? d.coffeeNear : d.studiosNear}</h2>
        <ol>
          {list.map((n, i) => (
            <li key={n.key}>
              <PageLink href={n.href}>
                <span className={`pin ${n.kind}`} aria-hidden>
                  {i + 1}
                </span>
                <b>{n.name}</b>
                <span className="far">{formatDistance(n.km, lang, d)}</span>
                <span>{n.info}</span>
              </PageLink>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function Source({ p, d, lang }: Omit<Place, 'section'>) {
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
