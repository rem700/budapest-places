'use client';
import { useMemo, useRef } from 'react';
import type { Point } from '@/lib/geo';
import type { PlaceKind } from '@/lib/nearest';
import { type Marker, useLeafletMap } from './useLeafletMap';

type Props = {
  kind: PlaceKind;
  name: string;
  at: Point;
  near: { key: string; kind: PlaceKind; name: string; at: Point }[];
  fail: string;
};

/** A small map on the page of a place: the place itself and its neighbours. */
export function PlaceMap({ kind, name, at, near, fail }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const markers = useMemo<Marker[]>(
    () => [
      { key: 'place', kind, name, at, label: '', selected: true },
      ...near.map((n, i) => ({
        ...n,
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
