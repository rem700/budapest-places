import { PageLink } from '@/components/PageLink';
import { CoffeeDrawing, StudioDrawing } from '@/components/drawings';
import { Header } from '@/components/Header';
import { cafes } from '@/data/cafes';
import { studios } from '@/data/studios';
import { districtNames, districtOrder } from '@/lib/districts';
import { dict, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { cafeFilters, studioFilters } from '@/lib/places';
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
  const studioLinks = studioFilters.filter((f) => ['light', 'pets', 'hour'].includes(f.key));
  const cafeLinks = cafeFilters.filter((f) => ['own', 'wifi', 'buda'].includes(f.key));
  const districts = districtOrder
    .map((district) => ({
      district,
      studioCount: studios.filter((s) => s.district === district).length,
      cafeCount: cafes.filter((c) => c.district === district).length,
    }))
    .filter((x) => x.studioCount + x.cafeCount > 0);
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
            <StudioDrawing />
            <h2>{d.studios}</h2>
            <p>{d.studiosLead}</p>
            <ul>
              {studioLinks.map((f) => (
                <li key={f.key}>
                  <PageLink href={`/${lang}/studios/?f=${f.key}`}>
                    <span>{d[f.label]}</span>
                    <span>{studios.filter(f.test).length}</span>
                  </PageLink>
                </li>
              ))}
            </ul>
            <PageLink className="btn dark" href={`/${lang}/studios/`}>
              {d.allStudios}
            </PageLink>
          </article>
          <article className="door band-g">
            <CoffeeDrawing />
            <h2>{d.coffeeTitle}</h2>
            <p>{d.coffeeLead}</p>
            <ul>
              {cafeLinks.map((f) => (
                <li key={f.key}>
                  <PageLink href={`/${lang}/coffee/?f=${f.key}`}>
                    <span>{d[f.label]}</span>
                    <span>{cafes.filter(f.test).length}</span>
                  </PageLink>
                </li>
              ))}
            </ul>
            <PageLink className="btn white" href={`/${lang}/coffee/`}>
              {d.allCoffee}
            </PageLink>
          </article>
        </section>
        <section className="wrap sec">
          <div className="row">
            <h2>{d.districts}</h2>
            <PageLink className="btn blue" href={`/${lang}/map/`}>
              {d.nearMe}
            </PageLink>
          </div>
          <div className="districts">
            {districts.map((x) => (
              <div key={x.district} className="plate">
                <small>{x.district}. ker.</small>
                <b>{districtNames[x.district]}</b>
                {x.studioCount > 0 && (
                  <PageLink href={`/${lang}/studios/?d=${x.district}`}>
                    {d.nStudios}: {x.studioCount}
                  </PageLink>
                )}
                {x.cafeCount > 0 && (
                  <PageLink href={`/${lang}/coffee/?d=${x.district}`}>
                    {d.nCafes}: {x.cafeCount}
                  </PageLink>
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
