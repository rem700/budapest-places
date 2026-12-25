import { PageLink } from '@/components/PageLink';
import type { FunRow, StudioRow } from '@/lib/places';
import { Plate } from '../Plate';

export function PlaceRow({ row: s }: { row: StudioRow | FunRow }) {
  return (
    <li className="item">
      <Plate top={s.districtLabel} name={s.address} />
      <div className="mid">
        <h2>
          <PageLink href={s.href}>{s.name}</PageLink>
        </h2>
        <p>{s.summary}</p>
        {s.has.length > 0 && (
          <ul className="has">
            {s.has.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        )}
      </div>
      <div className="pr">
        <strong>{s.price}</strong>
        <span>{s.priceNote}</span>
      </div>
    </li>
  );
}
