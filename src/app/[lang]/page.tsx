import Link from 'next/link';
import { Header } from '@/components/Shell';
import { cafes } from '@/data/cafes';
import { studios } from '@/data/studios';
import { BUDA, districtNames, order } from '@/lib/format';
import { dict, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, '', d.title, d.heroText);
}
export default async function Home({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  const S = [
    ['light', d.fLight, studios.filter((s) => s.daylight).length],
    ['pets', d.fPets, studios.filter((s) => s.pets).length],
    ['hour', d.fHour, studios.filter((s) => s.minHours === 1).length],
  ] as const;
  const C = [
    ['own', d.fOwn, cafes.filter((c) => c.ownRoast).length],
    ['wifi', d.fWifi, cafes.filter((c) => c.wifi).length],
    ['buda', d.fBuda, cafes.filter((c) => c.district && BUDA.includes(c.district)).length],
  ] as const;
  const ds = order
    .map((k) => ({
      k,
      s: studios.filter((x) => x.district === k).length,
      c: cafes.filter((x) => x.district === k).length,
    }))
    .filter((x) => x.s + x.c > 0);
  return (
    <>
      <Header lang={lang} />
      <main id="main">
        <section className="wrap hero">
          <h1>{d.heroTitle}</h1>
          <p>{d.heroText}</p>
        </section>
        <section className="wrap doors">
          <article className="door band-y">
            <svg
              aria-hidden
              viewBox="0 0 520 150"
              fill="none"
              stroke="#17201e"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 12h250v84c0 26-10 40-36 40H20M270 96c0 26 14 40 44 40h186M400 136 418 62 436 136M418 62V44M120 136V84h56v52M112 84h72" />
              <path d="M386 14h64l-10 32h-44z" fill="#fff" />
            </svg>
            <h2>{d.studios}</h2>
            <p>{d.studiosLead}</p>
            <ul>
              {S.map(([k, t, n]) => (
                <li key={k}>
                  <Link href={`/${lang}/studios/?f=${k}`}>
                    <span>{t}</span>
                    <span>{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="btn dark" href={`/${lang}/studios/`}>
              {d.allStudios}
            </Link>
          </article>
          <article className="door band-g">
            <svg
              aria-hidden
              viewBox="0 0 520 150"
              fill="none"
              stroke="#fff"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M60 26h150l-52 58h-46zM112 84h46v12h-46zM135 96v10M92 106h86l14 30H78zM20 136h480M392 86h14c22 0 22 32-2 32h-14M328 58c-8-10 8-16 0-28M360 58c-8-10 8-16 0-28" />
              <path d="M300 78h92v26c0 20-14 32-32 32h-28c-18 0-32-12-32-32z" fill="#f7c600" />
            </svg>
            <h2>{d.coffeeTitle}</h2>
            <p>{d.coffeeLead}</p>
            <ul>
              {C.map(([k, t, n]) => (
                <li key={k}>
                  <Link href={`/${lang}/coffee/?f=${k}`}>
                    <span>{t}</span>
                    <span>{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link className="btn white" href={`/${lang}/coffee/`}>
              {d.allCoffee}
            </Link>
          </article>
        </section>
        <section className="wrap sec">
          <div className="row">
            <h2>{d.districts}</h2>
            <Link className="btn blue" href={`/${lang}/map/`}>
              {d.nearMe}
            </Link>
          </div>
          <div className="districts">
            {ds.map((x) => (
              <div key={x.k} className="plate">
                <small>{x.k}. ker.</small>
                <b>{districtNames[x.k]}</b>
                {x.s > 0 && (
                  <Link href={`/${lang}/studios/?d=${x.k}`}>
                    {d.nStudios}: {x.s}
                  </Link>
                )}
                {x.c > 0 && (
                  <Link href={`/${lang}/coffee/?d=${x.k}`}>
                    {d.nCafes}: {x.c}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
        <section className="wrap two">
          <div>
            <h2>{d.howTitle}</h2>
            <p>{d.howText}</p>
          </div>
          {site.contactEmail && (
            <div>
              <h2>{d.ownerTitle}</h2>
              <p>{d.ownerText}</p>
              <a className="btn" href={`mailto:${site.contactEmail}`}>
                {d.ownerCta}
              </a>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
