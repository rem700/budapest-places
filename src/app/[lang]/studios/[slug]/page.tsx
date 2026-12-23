import { PageLink } from '@/components/PageLink';
import { Header } from '@/components/Header';
import { Buttons, Source, Top } from '@/components/Detail';
import { studios } from '@/data/studios';
import { dict, langs, type Lang } from '@/lib/i18n';
import { ft, gross, priceLabel } from '@/lib/price';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, placeJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
type P = { params: Promise<{ lang: Lang; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => studios.map((s) => ({ lang, slug: s.slug })));
const get = (slug: string) => studios.find((s) => s.slug === slug)!;
export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const s = get(slug);
  return meta(lang, `studios/${slug}/`, `${s.name}: ${dict[lang].studios.toLowerCase()}`, s.short[lang]);
}
export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  const d = dict[lang];
  const s = get(slug);
  const p = priceLabel(s, d, lang);
  const yn = (v: boolean | null) => (v === null ? d.unknown : v ? d.yes : d.no);
  return (
    <>
      <Header lang={lang} path={`studios/${slug}/`} active="studios" />
      <main id="main" className="wrap pad">
        <JsonLd data={placeJsonLd(s, 'studios', lang)} />
        <JsonLd
          data={breadcrumbJsonLd(lang, [
            { name: d.studios, path: 'studios/' },
            { name: s.name, path: `studios/${slug}/` },
          ])}
        />
        <PageLink href={`/${lang}/studios/`}>{d.back}</PageLink>
        <Top p={s} d={d} />
        <div className="detail">
          <div>
            <section>
              <p className="lead">{s.short[lang]}</p>
            </section>
            <section>
              <h2>{d.price}</h2>
              {s.rates ? (
                <>
                  <div className="scroll">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">{d.room}</th>
                          <th scope="col">{d.dayCol}</th>
                          <th scope="col">{d.offCol}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {s.rates.map((r) => (
                          <tr key={r.room.en}>
                            <th scope="row">{r.room[lang]}</th>
                            <td>
                              <strong>{ft(gross(r.day), lang)}</strong>
                            </td>
                            <td>{ft(gross(r.off), lang)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p style={{ marginTop: 12 }}>{d.vatNote}</p>
                </>
              ) : (
                <>
                  <div className="big">{p.big}</div>
                  <p>{p.note}</p>
                  {s.price?.vat === 'net' && <p style={{ marginTop: 10 }}>{d.vatNote}</p>}
                </>
              )}
            </section>
            {s.details && (
              <section>
                <h2>{d.inside}</h2>
                <p>{s.details[lang]}</p>
              </section>
            )}
          </div>
          <aside className="band-y">
            <h2>{d.before}</h2>
            <dl>
              <div>
                <dt>{d.pets}</dt>
                <dd>{s.petsNote?.[lang] ?? yn(s.pets)}</dd>
              </div>
              <div>
                <dt>{d.daylight}</dt>
                <dd>{yn(s.daylight)}</dd>
              </div>
              {s.price?.per !== 'session30' && (
                <div>
                  <dt>{d.min}</dt>
                  <dd>{s.minHours ?? d.unknown}</dd>
                </div>
              )}
            </dl>
            <Buttons p={s} d={d} lang={lang} kind="studios" />
          </aside>
        </div>
        <Source p={s} d={d} lang={lang} />
      </main>
    </>
  );
}
