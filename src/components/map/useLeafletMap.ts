import 'leaflet/dist/leaflet.css';
import type * as Leaflet from 'leaflet';
import { type RefObject, useEffect, useEffectEvent, useRef, useState } from 'react';
import type { Point } from '@/lib/geo';
import type { PlaceKind } from '@/lib/nearest';

export type Marker = {
  key: string;
  kind: PlaceKind;
  name: string;
  at: Point;
  label: string;
  selected: boolean;
};
type Options = {
  start: Point;
  me?: Point;
  markers: Marker[];
  /** A small map inside a long page: shows all its markers at once and leaves the mouse wheel to the page */
  calm?: boolean;
  onMarker: (key: string) => void;
  onPoint: (at: Point) => void;
};
type Loaded = { L: typeof Leaflet; map: Leaflet.Map; layer: Leaflet.LayerGroup };

const NEAR_ZOOM = 14;
const pin = ({ kind, label, selected }: Marker) =>
  `<span class="pin ${kind} ${label ? '' : 'dot'} ${selected ? 'on' : ''}">${label}</span>`;

/** Keeps a Leaflet map in step with React state. Leaflet is loaded only on the map page. */
export function useLeafletMap(
  box: RefObject<HTMLDivElement | null>,
  { start, me, markers, calm = false, onMarker, onPoint }: Options,
) {
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [failed, setFailed] = useState(false);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const pointClicked = useEffectEvent(onPoint);
  const markerClicked = useEffectEvent(onMarker);
  const firstView = useEffectEvent((map: Leaflet.Map) => {
    map.setView(start, NEAR_ZOOM);
    if (calm) map.fitBounds([start, ...markers.map((m) => m.at)], { padding: [48, 48], maxZoom: 15 });
  });

  useEffect(() => {
    let cancelled = false;
    let map: Leaflet.Map | undefined;
    const build = ({ default: L }: { default: typeof Leaflet }) => {
      if (cancelled || !box.current) return;
      map = L.map(box.current, { scrollWheelZoom: !calm });
      firstView(map);
      map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      map.on('click', (e) => pointClicked([e.latlng.lat, e.latlng.lng]));
      mapRef.current = map;
      setLoaded({ L, map, layer: L.layerGroup().addTo(map) });
    };
    // The list works without the map, so a lost file must not break the page
    import('leaflet').then(build).catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
  }, [box, calm]);

  useEffect(() => {
    if (!loaded) return;
    const { L, layer } = loaded;
    layer.clearLayers();
    markers.forEach((m, i) => {
      const size = m.label ? 32 : 18;
      L.marker(m.at, {
        icon: L.divIcon({ className: '', iconSize: [size, size], html: pin(m) }),
        title: m.name,
        alt: m.name,
        keyboard: false, // the list next to the map does the same and works from the keyboard
        zIndexOffset: m.selected ? 2000 : 1000 - i * 10,
      })
        .on('click', () => markerClicked(m.key))
        .addTo(layer);
    });
    if (!me) return;
    L.marker(me, {
      icon: L.divIcon({ className: '', iconSize: [22, 22], html: '<span class="me" style="display:block"></span>' }),
      interactive: false,
      keyboard: false,
      zIndexOffset: 1500,
    }).addTo(layer);
  }, [loaded, markers, me]);

  return {
    failed,
    showNear: (at: Point) => mapRef.current?.setView(at, Math.max(mapRef.current.getZoom(), NEAR_ZOOM)),
    panTo: (at: Point) => mapRef.current?.panTo(at),
  };
}
