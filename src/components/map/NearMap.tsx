'use client';
import { PageLink } from '@/components/PageLink';
import { useSearchParams } from 'next/navigation';
import { Fragment, Suspense, useMemo, useRef, useState } from 'react';
import { currentPosition, distanceKm, formatDistance, type Point } from '@/lib/geo';
import type { Lang } from '@/lib/i18n';
import type { MapPlace, PlaceKind } from '@/lib/nearest';
import { NearList } from './NearList';
import { centre, stations } from './stations';
import type { MapTexts } from './texts';
import { type Marker, useLeafletMap } from './useLeafletMap';

type Props = { places: MapPlace[]; texts: MapTexts; lang: Lang };
type Origin = { at: Point; name: string };

const FIRST = 7;
const CITY_RADIUS_KM = 30;

/** /map/?p=studios/holker opens the map at that place. */
export function NearMap(props: Props) {
  return (
    <Suspense fallback={<View {...props} />}>
      <FromAddress {...props} />
    </Suspense>
  );
}
function FromAddress(props: Props) {
  const wanted = useSearchParams().get('p');
  return <View key={wanted} {...props} opened={props.places.find((p) => p.key === wanted)} />;
}

function View({ places, texts: d, lang, opened }: Props & { opened?: MapPlace }) {
  const [origin, setOrigin] = useState<Origin>(opened?.at ? { at: opened.at, name: opened.name } : centre);
  const [selected, setSelected] = useState<string | null>(opened?.at ? opened.key : null);
  const [problem, setProblem] = useState('');
  const [locating, setLocating] = useState(false);
  const lastSearch = useRef(0);
  const [visible, setVisible] = useState({ studio: true, cafe: true, fun: true });
  const [showAll, setShowAll] = useState(false);

  const sorted = useMemo(
    () =>
      places
        .flatMap((p) => (p.at && visible[p.kind] ? { ...p, at: p.at, km: distanceKm(origin.at, p.at) } : []))
        .sort((a, b) => a.km - b.km)
        .map((p, i) => ({ ...p, number: i + 1, distance: formatDistance(p.km, lang, d) })),
    [places, visible, origin, lang, d],
  );
  const listed = sorted.filter((p) => showAll || p.number <= FIRST || p.key === selected);
  const withoutAddress = places.filter((p) => !p.at && visible[p.kind]);

  const markers = useMemo<Marker[]>(
    () =>
      sorted.map((p) => {
        const isSelected = p.key === selected;
        const numbered = showAll || p.number <= FIRST || isSelected;
        return {
          key: p.key,
          kind: p.kind,
          name: p.name,
          at: p.at,
          label: numbered ? String(p.number) : '',
          selected: isSelected,
        };
      }),
    [sorted, selected, showAll],
  );

  const searchFrom = (next: Origin) => {
    lastSearch.current += 1; // a location that arrives later must not replace this choice
    setLocating(false);
    setOrigin(next);
    setProblem('');
    setSelected(null);
    setShowAll(false);
  };
  const box = useRef<HTMLDivElement>(null);
  const map = useLeafletMap(box, {
    start: origin.at,
    me: origin.at,
    markers,
    onMarker: setSelected,
    onPoint: (at) => searchFrom({ at, name: d.mapPoint }),
  });
  const goTo = (next: Origin) => {
    searchFrom(next);
    map.showNear(next.at);
  };
  const locate = async () => {
    const search = ++lastSearch.current;
    setLocating(true);
    try {
      const at = await currentPosition();
      if (search !== lastSearch.current) return;
      if (distanceKm(at, centre.at) > CITY_RADIUS_KM) setProblem(d.geoFar);
      else goTo({ at, name: d.myPlace });
    } catch {
      if (search === lastSearch.current) setProblem(d.geoFail);
    } finally {
      if (search === lastSearch.current) setLocating(false);
    }
  };
  const toggleKind = (kind: PlaceKind) => {
    setVisible((v) => ({ ...v, [kind]: !v[kind] }));
    setSelected(null);
  };

  return (
    <div className="nearpage">
      <section className="nearlist" aria-label={d.places}>
        <h1>{d.near}</h1>
        <p aria-live="polite">{locating ? d.locating : problem || `${d.nearFrom} ${origin.name}`}</p>
        <NearList
          places={listed}
          selected={selected}
          texts={d}
          onSelect={(p) => {
            const opening = p.key !== selected;
            setSelected(opening ? p.key : null);
            if (opening && p.at) map.panTo(p.at);
          }}
        />
        {sorted.length === 0 && (
          <div className="emptybox">
            <p>{d.none}</p>
          </div>
        )}
        {!showAll && sorted.length > FIRST && (
          <button className="btn wide" onClick={() => setShowAll(true)}>
            {d.showAll} ({sorted.length})
          </button>
        )}
        {withoutAddress.length > 0 && (
          <p className="sm unplaced">
            {d.noAddress}{' '}
            {withoutAddress.map((p, i) => (
              <Fragment key={p.key}>
                {i > 0 && ', '}
                <PageLink href={p.href}>{p.name}</PageLink>
              </Fragment>
            ))}
          </p>
        )}
      </section>
      <section className="nearmap" aria-label={d.map}>
        <div className="filters">
          <button className="btn blue" disabled={locating} onClick={() => void locate()}>
            {d.locate}
          </button>
          <button className="chip st" aria-pressed={visible.studio} onClick={() => toggleKind('studio')}>
            {d.studios}
          </button>
          <button className="chip ca" aria-pressed={visible.cafe} onClick={() => toggleKind('cafe')}>
            {d.coffee}
          </button>
          <button className="chip fu" aria-pressed={visible.fun} onClick={() => toggleKind('fun')}>
            {d.fun}
          </button>
        </div>
        <div className="canvas">
          {map.failed && <p className="lost">{d.mapFail}</p>}
          <div ref={box} hidden={map.failed} />
        </div>
        <div className="filters">
          <strong>{d.pick}</strong>
          {stations.map((s) => (
            <button key={s.name} className="chip from" aria-pressed={origin.name === s.name} onClick={() => goTo(s)}>
              {s.name}
            </button>
          ))}
        </div>
        <p className="sm">{d.geoNote}</p>
      </section>
    </div>
  );
}
