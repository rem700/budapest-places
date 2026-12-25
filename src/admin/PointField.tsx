import { useMemo, useRef, useState } from 'react';
import { centre } from '@/components/map/stations';
import { type Marker, useLeafletMap } from '@/components/map/useLeafletMap';
import { districtNames } from '@/lib/districts';
import type { Point } from '@/lib/geo';
import type { Kind, Place } from './catalogues';
import { Input, NumberInput, Select } from './fields';
import { findAddress } from './geocode';

type Props = {
  kind: Kind;
  place: Place;
  errors: Record<string, string | undefined>;
  onChange: (change: Partial<Pick<Place, 'address' | 'district' | 'town' | 'lat' | 'lng'>>) => void;
};
const districtOptions = [
  ['', 'Неизвестен'] as const,
  ...Object.entries(districtNames).map(([k, name]) => [k, `${k}. ${name}`] as const),
];
const round = (n: number) => Number(n.toFixed(5));

export function PointField({ kind, place, errors, onChange }: Props) {
  const { address, district, town, lat, lng, name } = place;
  const [status, setStatus] = useState('');
  const [searching, setSearching] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  const markers = useMemo<Marker[]>(
    () =>
      lat !== null && lng !== null ? [{ key: 'place', kind, name, at: [lat, lng], label: '', selected: true }] : [],
    [kind, name, lat, lng],
  );
  const start: Point = lat !== null && lng !== null ? [lat, lng] : centre.at;
  const map = useLeafletMap(box, {
    start,
    markers,
    onMarker: () => {},
    onPoint: ([newLat, newLng]) => {
      onChange({ lat: round(newLat), lng: round(newLng) });
      setStatus('Точка поставлена вручную.');
    },
  });

  const search = async () => {
    if (!address?.trim()) return setStatus('Сначала впишите адрес.');
    setSearching(true);
    setStatus('Ищу…');
    try {
      const found = await findAddress(address.trim());
      if (!found) return setStatus('Адрес не нашёлся. Проверьте его или нажмите на нужное место на карте.');
      onChange({ lat: found.at[0], lng: found.at[1], ...(found.district && { district: found.district }) });
      map.showNear(found.at);
      setStatus('Нашлось. Проверьте точку на карте и поправьте её нажатием, если она стоит не там.');
    } catch {
      setStatus('Поиск не ответил. Нажмите на нужное место на карте.');
    } finally {
      setSearching(false);
    }
  };

  return (
    <section>
      <h2>Где находится</h2>
      <div className="cols">
        <Input
          label="Улица и дом"
          hint="Как на табличке, например: Veres Pálné u. 17"
          error={errors.address}
          value={address ?? ''}
          onChange={(v) => onChange({ address: v || null })}
        />
        <Select
          label="Район"
          error={errors.district}
          value={district ?? ''}
          options={districtOptions}
          onChange={(v) => onChange({ district: v || null })}
        />
        <Input
          label="Город, если не Будапешт"
          hint="Для мест сразу за городом, например: Budaörs"
          error={errors.town}
          value={town ?? ''}
          onChange={(v) => onChange({ town: v })}
        />
      </div>
      <div className="line">
        <button type="button" className="btn blue" disabled={searching} onClick={() => void search()}>
          Найти на карте
        </button>
        {lat !== null && (
          <button type="button" className="btn" onClick={() => onChange({ lat: null, lng: null })}>
            Убрать точку
          </button>
        )}
      </div>
      <p aria-live="polite">{status || 'Или нажмите на нужное место на карте.'}</p>
      {errors.point && <p className="bad">{errors.point}</p>}
      <div className="canvas">
        {map.failed && <p className="lost">Карта не загрузилась. Впишите координаты ниже или обновите страницу.</p>}
        <div ref={box} hidden={map.failed} />
      </div>
      <div className="cols">
        <NumberInput label="Широта" value={lat} onChange={(v) => onChange({ lat: v })} />
        <NumberInput label="Долгота" value={lng} onChange={(v) => onChange({ lng: v })} />
      </div>
    </section>
  );
}
