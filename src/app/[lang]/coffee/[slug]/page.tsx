import { Buttons, Neighbours, Source, Top } from '@/components/Detail';
import { cafes } from '@/data/cafes';
import { dict, langs, type Lang } from '@/lib/i18n';
import { brewText } from '@/lib/places';
import { JsonLd } from '@/components/JsonLd';
import { TopicLinks } from '@/components/TopicLinks';
import { breadcrumbJsonLd, placeJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicsWith } from '@/lib/topics';
import { cafeSnippet } from '@/lib/placeMeta';
type P = { params: Promise<{ lang: Lang; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => cafes.map((c) => ({ lang, slug: c.slug })));
const get = (slug: string) => cafes.find((c) => c.slug === slug)!;
export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const c = get(slug);
  const d = dict[lang];
  const { title, description } = cafeSnippet(c, d, lang);
  return meta(lang, `coffee/${slug}/`, title, description);
}
export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  const d = dict[lang];
  const c = get(slug);
  const yn = (v: boolean | null) => (v === null ? d.unknown : v ? d.yes : d.no);
  const facts = [
    [d.fWifi, yn(c.wifi)],
    [d.laptop, c.laptop?.[lang] ?? d.unknown],
    [d.fDogs, yn(c.dogs)],
    [d.terrace, yn(c.terrace)],
  ] as const;
  return (
    <main id="main" className="place">
      <JsonLd data={placeJsonLd(c, 'coffee', lang)} />
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: d.coffeeTitle, path: 'coffee/' },
          { name: c.name, path: `coffee/${slug}/` },
        ])}
      />
      <Top p={c} d={d} lang={lang} section="coffee">
        <div className="price">
          <strong>{c.beans?.[lang] ?? d.unknown}</strong>
          <span>{d.beans}</span>
        </div>
      </Top>
      <div className="wrap place-body">
        <div className="place-text">
          <p className="lead">
            {d.brew}: {brewText(c, lang) || d.unknown}
          </p>
          {c.note && <p>{c.note[lang]}</p>}
          <Buttons p={c} d={d} lang={lang} section="coffee" />
        </div>
        <div className="facts-box">
          <h2>{d.good}</h2>
          <dl>
            {facts.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <Neighbours p={c} d={d} lang={lang} section="coffee" />
      <TopicLinks topics={topicsWith('coffee', slug)} title={d.moreTopics} lang={lang} />
      <div className="wrap">
        <Source p={c} d={d} lang={lang} />
      </div>
    </main>
  );
}
