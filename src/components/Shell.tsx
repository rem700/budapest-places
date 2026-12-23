import Link from 'next/link';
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
      <Link className="logo" href={`/${lang}/`}>
        {site.name}
      </Link>
      <nav className="nav" aria-label={d.sections}>
        {(['studios', 'coffee', 'map'] as const).map((k) => (
          <Link key={k} href={`/${lang}/${k}/`} aria-current={active === k ? 'page' : undefined}>
            {d[k]}
          </Link>
        ))}
      </nav>
      <nav className="langs" aria-label={d.language}>
        {langs.map((l) => (
          <Link
            key={l}
            href={`/${l}/${path}`}
            hrefLang={l}
            lang={l}
            title={dict[l].langName}
            aria-current={l === lang ? 'true' : undefined}
          >
            {l.toUpperCase()}
          </Link>
        ))}
      </nav>
    </header>
  );
}
export function Plate({ top, name, note, href }: { top: string; name: string; note?: string; href?: string }) {
  const inner = (
    <>
      <small>{top}</small>
      <b>{name}</b>
      {note && <i>{note}</i>}
    </>
  );
  return href ? (
    <Link className="plate" href={href}>
      {inner}
    </Link>
  ) : (
    <div className="plate">{inner}</div>
  );
}
