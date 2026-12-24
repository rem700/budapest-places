'use client';
import { useState } from 'react';
import { PageLink } from '@/components/PageLink';
import { centre, stations } from '@/components/map/stations';
import { formatDistance } from '@/lib/geo';
import type { Dict, Lang } from '@/lib/i18n';
import { type MapPlace, nearest } from '@/lib/nearest';

type Props = { places: MapPlace[]; texts: Pick<Dict, 'pick' | 'studios' | 'coffee' | 'm' | 'km'>; lang: Lang };

/** Pick a station, see the three nearest studios and the three nearest coffee shops. */
export function NearStation({ places, texts: d, lang }: Props) {
  const [station, setStation] = useState(centre);
  return (
    <div className="station">
      <div className="stops" role="group" aria-label={d.pick}>
        {stations.map((s) => (
          <button key={s.name} aria-pressed={s === station} onClick={() => setStation(s)}>
            {s.name}
          </button>
        ))}
      </div>
      <div className="station-lists" aria-live="polite">
        {(['studio', 'cafe'] as const).map((kind) => (
          <div key={kind} className={kind === 'studio' ? 'band-y' : 'band-g'}>
            <h3>{kind === 'studio' ? d.studios : d.coffee}</h3>
            <ol>
              {nearest(places, station.at, kind, 3).map((p) => (
                <li key={`${station.name} ${p.key}`}>
                  <PageLink href={p.href}>
                    <b>{p.name}</b>
                    <span className="far">{formatDistance(p.km, lang, d)}</span>
                    <span>{p.info}</span>
                  </PageLink>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
