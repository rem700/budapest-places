import { Header } from '@/components/Header';
import { NearStation } from '@/components/home/NearStation';
import { KnightAd } from '@/components/KnightAd';
import { JsonLd } from '@/components/JsonLd';
import { PageLink } from '@/components/PageLink';
import { Picture } from '@/components/Picture';
import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import { districtNames, districtOrder } from '@/lib/districts';
import { dict, type Lang, pick } from '@/lib/i18n';
import { siteJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicPath } from '@/lib/topics';
import { funFilters, mapPlaces, studioRows } from '@/lib/places';
import { ft } from '@/lib/price';
import { site } from '@/lib/site';

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, '', d.title, d.homeMeta);
}
export default async function Home({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  const priced = studioRows(d, lang)
    .flatMap((s) => (s.hourly === null ? [] : { ...s, hourly: s.hourly }))
    .sort((a, b) => a.hourly - b.hourly);
  const cheapest = priced[0]?.hourly ?? 0;
  const dearest = priced.at(-1)?.hourly ?? 1;
  // A dozen steps from the cheapest to the dearest: the full list lives on the studios page.
  const steps = Math.min(priced.length, 12);
  const ladder = priced.filter((_, i) => {
    const step = Math.round((i * (steps - 1)) / (priced.length - 1 || 1));
    return i === Math.round((step * (priced.length - 1)) / (steps - 1 || 1));
  });
  const own = cafes.filter((c) => c.ownRoast);
  const guests = cafes.filter((c) => !c.ownRoast && c.beans);
  const districts = districtOrder
    .map((district) => ({
      district,
      studioCount: studios.filter((s) => s.district === district).length,
      cafeCount: cafes.filter((c) => c.district === district).length,
      funCount: fun.filter((f) => f.district === district).length,
    }))
    .filter((x) => x.studioCount + x.cafeCount + x.funCount > 0);

  return (
    <main id="main" className="home">
      <JsonLd data={siteJsonLd(lang)} />
      <section className="hero">
        <Header lang={lang} />
        <div className="wrap hero-text">
          <h1>{d.homeH1}</h1>
          <div>
            <p>{d.heroText}</p>
            <div className="line">
              <PageLink className="btn dark" href={`/${lang}/studios/`}>
                {d.allStudios}
              </PageLink>
              <PageLink className="btn leaf" href={`/${lang}/coffee/`}>
                {d.allCoffee}
              </PageLink>
              <PageLink className="btn rose" href={`/${lang}/fun/`}>
                {d.allFun}
              </PageLink>
            </div>
          </div>
        </div>
        <div className="wrap">
          <Picture name="bridge" d={d} className="hero-photo" first />
        </div>
      </section>

      <section className="wrap near-home">
        <div className="near-head">
          <h2>{d.nearTitle}</h2>
          <p>{d.nearText}</p>
        </div>
        <NearStation
          places={mapPlaces(d, lang)}
          texts={pick(d, 'pick', 'studios', 'coffee', 'fun', 'm', 'km')}
          lang={lang}
        />
        <PageLink className="btn" href={`/${lang}/map/`}>
          {d.openMap}
        </PageLink>
      </section>

      <section className="prices">
        <Picture name="softbox" d={d} className="prices-photo" />
        <div className="prices-body">
          <h2>{d.ladderTitle.replace('{a}', ft(cheapest, lang)).replace('{b}', ft(dearest, lang))}</h2>
          <p>{d.studiosIntro}</p>
          <ol className="ladder">
            {ladder.map((s) => (
              <li key={s.href}>
                <PageLink href={s.href}>
                  <span className="bar" style={{ width: `${(s.hourly / dearest) * 100}%` }} aria-hidden />
                  <b>{s.name}</b>
                  <span>{s.price}</span>
                </PageLink>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <KnightAd lang={lang} d={d} />

      <section className="roast band-g">
        <div className="wrap">
          <h2>{d.ownTitle}</h2>
          <ul className="roasters">
            {own.map((c) => (
              <li key={c.slug}>
                <PageLink href={`/${lang}/coffee/${c.slug}/`}>{c.name}</PageLink>
              </li>
            ))}
          </ul>
          <div className="guests">
            <Picture name="coffee" d={d} className="cup" />
            <div>
              <h2>{d.guestTitle}</h2>
              <p>{d.coffeeLead}</p>
              <ul>
                {guests.map((c) => (
                  <li key={c.slug}>
                    <PageLink href={`/${lang}/coffee/${c.slug}/`}>
                      <b>{c.name}</b>
                      <span>{c.beans?.[lang]}</span>
                    </PageLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap games">
        <div>
          <h2>{d.gamesTitle}</h2>
          <p>{d.funIntro}</p>
          <ul>
            {funFilters.map((f) => (
              <li key={f.key}>
                <PageLink href={`/${lang}/${topicPath('fun', { filter: f.key })}`}>
                  <b>{d[f.label]}</b>
                  <span>
                    {fun
                      .filter(f.test)
                      .map((x) => x.name)
                      .join(', ')}
                  </span>
                </PageLink>
              </li>
            ))}
          </ul>
        </div>
        <Picture name="darts" d={d} />
      </section>

      <section className="areas">
        <Picture name="river" d={d} className="areas-photo" />
        <div className="wrap">
          <h2>{d.districts}</h2>
          <ul>
            {districts.map((x) => (
              <li key={x.district}>
                <h3>
                  <span>{x.district}</span> {districtNames[x.district]}
                </h3>
                {x.studioCount > 0 && (
                  <PageLink className="tag y" href={`/${lang}/${topicPath('studios', { district: x.district })}`}>
                    {d.nStudios}: {x.studioCount}
                  </PageLink>
                )}
                {x.cafeCount > 0 && (
                  <PageLink className="tag g" href={`/${lang}/${topicPath('coffee', { district: x.district })}`}>
                    {d.nCafes}: {x.cafeCount}
                  </PageLink>
                )}
                {x.funCount > 0 && (
                  <PageLink className="tag r" href={`/${lang}/fun/?d=${x.district}`}>
                    {d.fun}: {x.funCount}
                  </PageLink>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="how">
        <div className="how-text">
          <h2>{d.howTitle}</h2>
          <p>{d.howText}</p>
          {site.contactEmail && (
            <>
              <h2>{d.ownerTitle}</h2>
              <p>{d.ownerText}</p>
              <a className="btn" href={`mailto:${site.contactEmail}`}>
                {d.ownerCta}
              </a>
            </>
          )}
        </div>
        <Picture name="street" d={d} />
      </section>
    </main>
  );
}
