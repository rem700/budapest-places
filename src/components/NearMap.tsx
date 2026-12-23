'use client';
import 'leaflet/dist/leaflet.css';
import type * as Leaflet from 'leaflet';
import Link from 'next/link';
import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react';
import { studios } from '@/data/studios';
import { cafes } from '@/data/cafes';
import { dict, type Lang } from '@/lib/i18n';
import { ker, priceLabel, routeUrl } from '@/lib/format';

type Pt = [number, number];
const deak = { name: 'Deák Ferenc tér', at: [47.4975, 19.0546] as Pt };
const stations: { name: string; at: Pt }[] = [
  deak,
  { name: 'Keleti', at: [47.5002, 19.0825] },
  { name: 'Széll Kálmán tér', at: [47.507, 19.0245] },
  { name: 'Móricz Zsigmond körtér', at: [47.4775, 19.047] },
];
const FIRST = 7;
const km = (a: Pt, b: Pt) => {
  const r = Math.PI / 180,
    x = (b[1] - a[1]) * r * Math.cos(((a[0] + b[0]) / 2) * r),
    y = (b[0] - a[0]) * r;
  return Math.hypot(x, y) * 6371;
};
export function NearMap({ lang }: { lang: Lang }) {
  const d = dict[lang];
  const [me, setMe] = useState<Pt>(deak.at);
  const [from, setFrom] = useState(deak.name);
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState({ studio: true, cafe: true });
  const [all, setAll] = useState(false);
  const [sel, setSel] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const L = useRef<typeof Leaflet | null>(null);
  const map = useRef<Leaflet.Map | null>(null);
  const layer = useRef<Leaflet.LayerGroup | null>(null);
  const [ready, setReady] = useState(false);

  const places = useMemo(
    () => [
      ...studios.map((s) => {
        const p = priceLabel(s, d, lang);
        return {
          key: 'studios/' + s.slug,
          kind: 'studio' as const,
          s,
          info: [p.big, p.note].filter(Boolean).join(' '),
        };
      }),
      ...cafes.map((c) => ({
        key: 'coffee/' + c.slug,
        kind: 'cafe' as const,
        s: c,
        info: c.beans?.[lang] ?? d.unknown,
      })),
    ],
    [d, lang],
  );
  const missing = places.filter((p) => p.s.lat === null && show[p.kind]);
  const sorted = useMemo(
    () =>
      places
        .filter((p) => p.s.lat !== null && p.s.lng !== null && show[p.kind])
        .map((p) => ({ ...p, at: [p.s.lat, p.s.lng] as Pt, dist: km(me, [p.s.lat!, p.s.lng!]) }))
        .sort((a, b) => a.dist - b.dist),
    [places, show, me],
  );
  const visible = sorted.filter((p, i) => all || i < FIRST || p.key === sel);

  const start = (at: Pt, name: string, move = true) => {
    setMe(at);
    setFrom(name);
    setMsg('');
    setSel(null);
    setAll(false);
    if (move) map.current?.setView(at, Math.max(map.current.getZoom(), 14));
  };
  const startFromMap = useEffectEvent(start);

  useEffect(() => {
    let dead = false;
    import('leaflet').then((m) => {
      if (dead || !box.current) return;
      const lf = (m as unknown as { default?: typeof Leaflet }).default ?? m;
      L.current = lf;
      const mp = lf.map(box.current).setView(deak.at, 14);
      lf.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(mp);
      mp.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
      mp.on('click', (e) => startFromMap([e.latlng.lat, e.latlng.lng], '', false));
      layer.current = lf.layerGroup().addTo(mp);
      map.current = mp;
      const want = new URLSearchParams(location.search).get('p');
      const hit = places.find((p) => p.key === want);
      if (hit?.s.lat && hit.s.lng) {
        startFromMap([hit.s.lat, hit.s.lng], hit.s.name);
        setSel(hit.key);
      }
      setReady(true);
    });
    return () => {
      dead = true;
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const lf = L.current,
      g = layer.current;
    if (!lf || !g) return;
    g.clearLayers();
    sorted.forEach((p, i) => {
      const on = p.key === sel,
        num = i < FIRST || all || on,
        size = num ? 32 : 18;
      lf.marker(p.at, {
        icon: lf.divIcon({
          className: '',
          iconSize: [size, size],
          html: `<span class="pin ${p.kind} ${num ? '' : 'dot'} ${on ? 'on' : ''}">${num ? i + 1 : ''}</span>`,
        }),
        title: p.s.name,
        alt: p.s.name,
        keyboard: false,
        zIndexOffset: on ? 2000 : 1000 - i * 10,
      })
        .on('click', () => setSel(p.key))
        .addTo(g);
    });
    lf.marker(me, {
      icon: lf.divIcon({ className: '', iconSize: [22, 22], html: '<span class="me" style="display:block"></span>' }),
      interactive: false,
      keyboard: false,
      zIndexOffset: 1500,
    }).addTo(g);
  }, [ready, sorted, sel, all, me]);

  const locate = () => {
    if (!navigator.geolocation) return setMsg(d.geoFail);
    navigator.geolocation.getCurrentPosition(
      (g) => {
        const at: Pt = [g.coords.latitude, g.coords.longitude];
        if (km(at, deak.at) > 30) setMsg(d.geoFar);
        else start(at, 'me');
      },
      () => setMsg(d.geoFail),
      { timeout: 10000 },
    );
  };
  const fromName = from === 'me' ? d.myPlace : from || d.mapPoint;
  const distText = (n: number) =>
    n < 0.975
      ? `${Math.max(50, Math.round(n * 20) * 50)} ${d.m}`
      : `${n.toFixed(1).replace('.', lang === 'en' ? '.' : ',')} ${d.km}`;
  return (
    <div className="nearpage">
      <section className="nearlist" aria-label={d.places}>
        <h1>{d.near}</h1>
        <p aria-live="polite">{msg || `${d.nearFrom} ${fromName}`}</p>
        <ol>
          {visible.map((p) => (
            <li key={p.key} className={'near' + (p.key === sel ? ' on' : '')}>
              <button
                aria-expanded={p.key === sel}
                onClick={() => {
                  setSel(p.key === sel ? null : p.key);
                  if (p.key !== sel) map.current?.panTo(p.at);
                }}
              >
                <span className={'pin ' + p.kind} aria-hidden>
                  {sorted.indexOf(p) + 1}
                </span>
                <span className="t">
                  <b>{p.s.name}</b>
                  <span>{p.info}</span>
                </span>
                <span className="dist">{distText(p.dist)}</span>
              </button>
              {p.key === sel && (
                <div className="more">
                  <p>
                    {ker(p.s.district, d)}, {p.s.address}
                  </p>
                  <a className="btn dark" href={routeUrl(p.s.name, p.s.address!)} target="_blank" rel="noopener">
                    {d.route}
                  </a>
                  <Link className="btn" href={`/${lang}/${p.key}/`}>
                    {d.details}
                  </Link>
                </div>
              )}
            </li>
          ))}
        </ol>
        {sorted.length === 0 && (
          <div className="emptybox">
            <p>{d.none}</p>
          </div>
        )}
        {!all && sorted.length > FIRST && (
          <button className="btn" style={{ width: '100%', marginTop: 12 }} onClick={() => setAll(true)}>
            {d.showAll} ({sorted.length})
          </button>
        )}
        {missing.length > 0 && (
          <p className="sm" style={{ marginTop: 14 }}>
            {d.noAddress}{' '}
            {missing.map((p, i) => (
              <span key={p.key}>
                {i > 0 && ', '}
                <Link href={`/${lang}/${p.key}/`}>{p.s.name}</Link>
              </span>
            ))}
          </p>
        )}
      </section>
      <section className="nearmap" aria-label={d.map}>
        <div className="filters">
          <button className="btn blue" onClick={locate}>
            {d.locate}
          </button>
          <button
            className="chip st"
            aria-pressed={show.studio}
            onClick={() => {
              setShow({ ...show, studio: !show.studio });
              setSel(null);
            }}
          >
            {d.studios}
          </button>
          <button
            className="chip ca"
            aria-pressed={show.cafe}
            onClick={() => {
              setShow({ ...show, cafe: !show.cafe });
              setSel(null);
            }}
          >
            {d.coffee}
          </button>
        </div>
        <div className="canvas">
          <div ref={box} />
        </div>
        <div className="filters">
          <strong>{d.pick}</strong>
          {stations.map((s) => (
            <button
              key={s.name}
              className="chip from"
              aria-pressed={from === s.name}
              onClick={() => start(s.at, s.name)}
            >
              {s.name}
            </button>
          ))}
        </div>
        <p className="sm">{d.geoNote}</p>
      </section>
    </div>
  );
}
