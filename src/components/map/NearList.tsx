import { PageLink } from '@/components/PageLink';
import type { Dict } from '@/lib/i18n';
import type { MapPlace } from '@/lib/nearest';

export type NearPlace = MapPlace & { number: number; distance: string };
type Props = {
  places: NearPlace[];
  selected: string | null;
  onSelect: (place: NearPlace) => void;
  texts: Pick<Dict, 'route' | 'details'>;
};
export function NearList({ places, selected, onSelect, texts }: Props) {
  return (
    <ol>
      {places.map((p) => {
        const open = p.key === selected;
        return (
          <li key={p.key} className={open ? 'near on' : 'near'}>
            <button aria-expanded={open} onClick={() => onSelect(p)}>
              <span className={`pin ${p.kind}`} aria-hidden>
                {p.number}
              </span>
              <span className="t">
                <b>{p.name}</b>
                <span>{p.info}</span>
              </span>
              <span className="dist">{p.distance}</span>
            </button>
            {open && (
              <div className="more">
                <p>{p.address}</p>
                <a className="btn dark" href={p.route} target="_blank" rel="noopener">
                  {texts.route}
                </a>
                <PageLink className="btn" href={p.href}>
                  {texts.details}
                </PageLink>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
