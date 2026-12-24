'use client';
import { useMemo, useRef } from 'react';
import type { Point } from '@/lib/geo';
import { type Marker, useLeafletMap } from './useLeafletMap';

type Props = {
  kind: 'studio' | 'cafe';
  name: string;
  at: Point;
  near: { key: string; name: string; at: Point }[];
  fail: string;
};

/** A small map on the page of a place: the place itself and its neighbours of the other kind. */
export function PlaceMap({ kind, name, at, near, fail }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const markers = useMemo<Marker[]>(
    () => [
      { key: 'place', kind, name, at, label: '', selected: true },
      ...near.map((n, i) => ({
        ...n,
        kind: kind === 'studio' ? ('cafe' as const) : ('studio' as const),
        label: String(i + 1),
        selected: false,
      })),
    ],
    [kind, name, at, near],
  );
  const map = useLeafletMap(box, { start: at, markers, calm: true, onMarker: () => {}, onPoint: () => {} });
  return (
    <div className="canvas">
      {map.failed && <p className="lost">{fail}</p>}
      <div ref={box} hidden={map.failed} />
    </div>
  );
}
