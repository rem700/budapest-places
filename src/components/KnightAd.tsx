import type { Dict, Lang } from '@/lib/i18n';
import { Picture } from './Picture';

const SITE = 'budapestknight.eu';

/** The only advertisement of the site: one quiet card below the places, always with a label. */
export function KnightAd({ lang, d }: { lang: Lang; d: Dict }) {
  return (
    <div className="wrap">
      <aside className="knight" aria-label={d.adLabel}>
        <Picture name="knight" d={d} />
        <div>
          <small>{d.adLabel}</small>
          <h2>{d.knightTitle}</h2>
          <p>{d.knightText}</p>
        </div>
        <a
          href={`https://${SITE}/${lang}/?utm_source=budaspots&utm_medium=banner`}
          target="_blank"
          rel="sponsored noopener"
          data-action="ad"
          data-place={SITE}
        >
          {SITE}
        </a>
      </aside>
    </div>
  );
}
