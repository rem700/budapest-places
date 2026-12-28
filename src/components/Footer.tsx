import { CookieSettings } from '@/components/Analytics';
import { PageLink } from '@/components/PageLink';
import { dict, langs, type Lang } from '@/lib/i18n';
import { sections } from '@/lib/sections';
import { site } from '@/lib/site';

export function Footer({ lang }: { lang: Lang }) {
  const d = dict[lang];
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <p className="foot-name" aria-hidden>
            {site.name}
          </p>
          <div className="foot-links">
            {([...sections, 'map'] as const).map((k) => (
              <PageLink key={k} href={`/${lang}/${k}/`}>
                {d[k]}
              </PageLink>
            ))}
            <PageLink href={`/${lang}/privacy/`}>{d.cookieMore}</PageLink>
            {site.analyticsId && <CookieSettings label={d.cookieSettings} />}
          </div>
          <div className="foot-links">
            {langs.map((l) => (
              <PageLink key={l} href={`/${l}/`} lang={l} hrefLang={l}>
                {dict[l].langName}
              </PageLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
