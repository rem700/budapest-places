import Link from 'next/link';
import { Header } from '@/components/Shell';
import { Buttons, Source, Top } from '@/components/Detail';
import { cafes } from '@/data/cafes';
import { dict, langs, type Lang } from '@/lib/i18n';
import { brewText } from '@/lib/format';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbJsonLd, placeJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
type P = { params: Promise<{ lang: Lang; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => cafes.map((c) => ({ lang, slug: c.slug })));
const get = (slug: string) => cafes.find((c) => c.slug === slug)!;
export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const c = get(slug);
  const d = dict[lang];
  return meta(
    lang,
    `coffee/${slug}/`,
    c.name,
    `${d.coffeeTitle}, ${c.address}. ${d.beans}: ${c.beans?.[lang] ?? d.unknown}.`,
  );
}
export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  const d = dict[lang];
  const c = get(slug);
  const yn = (v: boolean | null) => (v === null ? d.unknown : v ? d.yes : d.no);
  return (
    <>
      <Header lang={lang} path={`coffee/${slug}/`} active="coffee" />
      <main id="main" className="wrap pad">
        <JsonLd data={placeJsonLd(c, 'coffee', lang)} />
        <JsonLd
          data={breadcrumbJsonLd(lang, [
            { name: d.coffeeTitle, path: 'coffee/' },
            { name: c.name, path: `coffee/${slug}/` },
          ])}
        />
        <Link href={`/${lang}/coffee/`}>{d.back}</Link>
        <Top p={c} d={d} />
        <div className="detail">
          <div>
            <section>
              <h2>{d.beans}</h2>
              <p className="lead">{c.beans?.[lang] ?? d.unknown}</p>
            </section>
            <section>
              <h2>{d.brew}</h2>
              <p className="lead">{brewText(c, lang) || d.unknown}</p>
            </section>
            {c.note && (
              <section>
                <p>{c.note[lang]}</p>
              </section>
            )}
          </div>
          <aside className="band-g">
            <h2>{d.good}</h2>
            <dl>
              <div>
                <dt>Wi-Fi</dt>
                <dd>{yn(c.wifi)}</dd>
              </div>
              <div>
                <dt style={{ textTransform: 'capitalize' }}>{d.laptop}</dt>
                <dd>{c.laptop?.[lang] ?? d.unknown}</dd>
              </div>
              <div>
                <dt>{d.fDogs}</dt>
                <dd>{yn(c.dogs)}</dd>
              </div>
              <div>
                <dt style={{ textTransform: 'capitalize' }}>{d.terrace}</dt>
                <dd>{yn(c.terrace)}</dd>
              </div>
            </dl>
            <Buttons p={c} d={d} lang={lang} kind="coffee" />
          </aside>
        </div>
        <Source p={c} d={d} lang={lang} />
      </main>
    </>
  );
}
