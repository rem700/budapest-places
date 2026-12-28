import { Header } from '@/components/Header';
import { PlaceMap } from '@/components/map/PlaceMap';
import { PageLink } from '@/components/PageLink';
import type { AnyPlace } from '@/data/types';
import { longDate } from '@/lib/dates';
import { formatDistance } from '@/lib/geo';
import type { Dict, Lang } from '@/lib/i18n';
import { nearest } from '@/lib/nearest';
import { districtLabel, mapPlaces, routeUrl } from '@/lib/places';
import { bands, kindOf, type Section } from '@/lib/sections';
import { Plate } from './Plate';

const WALKABLE_KM = 4;
type Place = { p: AnyPlace; d: Dict; lang: Lang; section: Section };

/** The coloured top of a place page: name, address and what the visitor came for (`children`). */
export function Top({ p, d, lang, section, children }: Place & { children: React.ReactNode }) {
  return (
    <div className={bands[section]}>
      <Header lang={lang} path={`${section}/${p.slug}/`} active={section} />
      <div className="wrap place-top">
        <PageLink className="back" href={`/${lang}/${section}/`}>
          {d.back}
        </PageLink>
        <h1>{p.name}</h1>
        <div className="place-key">
          <Plate top={districtLabel(p, d)} name={p.address ?? d.unknown} />
          {children}
        </div>
      </div>
    </div>
  );
}
export function Buttons({ p, d, lang, section }: Place) {
  const place = `${section}/${p.slug}`;
  return (
    <div className="actions">
      {p.website && (
        <a
          className="btn dark"
          href={p.website}
          target="_blank"
          rel="noopener"
          data-action="website"
          data-place={place}
        >
          {d.toSite}
        </a>
      )}
      {p.address && (
        <a
          className={p.website ? 'btn' : 'btn dark'}
          href={routeUrl(p)}
          target="_blank"
          rel="noopener"
          data-action="route"
          data-place={place}
        >
          {d.route}
        </a>
      )}
      {p.phone && (
        <a className="btn" href={'tel:' + p.phone.replace(/\s/g, '')} data-action="call" data-place={place}>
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
/** Studios next to a coffee shop, coffee next to everything else. */
export function Neighbours({ p, d, lang, section }: Place) {
  if (p.lat === null || p.lng === null) return null;
  const at = [p.lat, p.lng] as [number, number];
  const other = section === 'coffee' ? 'studio' : 'cafe';
  const list = nearest(mapPlaces(d, lang), at, other, 3).filter((n) => n.km < WALKABLE_KM);
  if (list.length === 0) return null;
  return (
    <section className="around">
      <PlaceMap
        kind={kindOf[section]}
        name={p.name}
        at={at}
        near={list.map((n) => ({ key: n.key, kind: n.kind, name: n.name, at: n.at }))}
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
  const date = longDate(p.checked, lang);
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
