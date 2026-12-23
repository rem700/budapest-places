import { PageLink } from '@/components/PageLink';
import { dict, langs, type Lang } from '@/lib/i18n';
import { site } from '@/lib/site';

export function Header({
  lang,
  path = '',
  active,
}: {
  lang: Lang;
  path?: string;
  active?: 'studios' | 'coffee' | 'map';
}) {
  const d = dict[lang];
  return (
    <header className="wrap head">
      <a className="skip" href="#main">
        {d.skip}
      </a>
      <PageLink className="logo" href={`/${lang}/`}>
        {site.name}
      </PageLink>
      <nav className="nav" aria-label={d.sections}>
        {(['studios', 'coffee', 'map'] as const).map((k) => (
          <PageLink key={k} href={`/${lang}/${k}/`} aria-current={active === k ? 'page' : undefined}>
            {d[k]}
          </PageLink>
        ))}
      </nav>
      <nav className="langs" aria-label={d.language}>
        {langs.map((l) => (
          <PageLink
            key={l}
            href={`/${l}/${path}`}
            hrefLang={l}
            lang={l}
            title={dict[l].langName}
            aria-current={l === lang ? 'true' : undefined}
          >
            {l.toUpperCase()}
          </PageLink>
        ))}
      </nav>
    </header>
  );
}
