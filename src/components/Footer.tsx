import { PageLink } from '@/components/PageLink';
import { dict, langs, type Lang } from '@/lib/i18n';
import { photos } from '@/lib/photos';
import { site } from '@/lib/site';

export function Footer({ lang }: { lang: Lang }) {
  const d = dict[lang];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-links">
            {(['studios', 'coffee', 'map'] as const).map((k) => (
              <PageLink key={k} href={`/${lang}/${k}/`}>
                {d[k]}
              </PageLink>
            ))}
          </div>
          <div className="foot-links">
            {langs.map((l) => (
              <PageLink key={l} href={`/${l}/`} lang={l} hrefLang={l}>
                {dict[l].langName}
              </PageLink>
            ))}
          </div>
          <details>
            <summary>{d.photos}</summary>
            <ul>
              {Object.values(photos).map((p) => (
                <li key={p.url}>
                  <a href={p.url} rel="noopener">
                    {p.title}
                  </a>
                  , {p.author}, {p.licence}
                </li>
              ))}
            </ul>
          </details>
        </div>
        <p className="foot-name" aria-hidden>
          {site.name}
        </p>
      </div>
    </footer>
  );
}
