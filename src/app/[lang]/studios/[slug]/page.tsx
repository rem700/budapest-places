import { Buttons, Neighbours, Source, Top } from '@/components/Detail';
import { studios } from '@/data/studios';
import { dict, langs, type Lang } from '@/lib/i18n';
import { ft, gross, priceLabel } from '@/lib/price';
import { KnightAd } from '@/components/KnightAd';
import { JsonLd } from '@/components/JsonLd';
import { TopicLinks } from '@/components/TopicLinks';
import { breadcrumbJsonLd, placeJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicsWith } from '@/lib/topics';
import { studioSnippet } from '@/lib/placeMeta';
type P = { params: Promise<{ lang: Lang; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => studios.map((s) => ({ lang, slug: s.slug })));
const get = (slug: string) => studios.find((s) => s.slug === slug)!;
export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const s = get(slug);
  const { title, description } = studioSnippet(s, dict[lang], lang);
  return meta(lang, `studios/${slug}/`, title, description);
}
export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  const d = dict[lang];
  const s = get(slug);
  const p = priceLabel(s, d, lang);
  const yn = (v: boolean | null) => (v === null ? d.unknown : v ? d.yes : d.no);
  const facts = [
    [d.pets, s.petsNote?.[lang] ?? yn(s.pets)],
    [d.daylight, yn(s.daylight)],
    ...(s.price?.per === 'session30' ? [] : [[d.min, s.minHours ?? d.unknown]]),
  ];
  return (
    <main id="main" className="place">
      <JsonLd data={placeJsonLd(s, 'studios', lang, s.price ? p.big : undefined)} />
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: d.studios, path: 'studios/' },
          { name: s.name, path: `studios/${slug}/` },
        ])}
      />
      <Top p={s} d={d} lang={lang} section="studios">
        <div className="price">
          <strong>{p.big}</strong>
          <span>{p.note}</span>
        </div>
      </Top>
      <div className="wrap place-body">
        <div className="place-text">
          <p className="lead">{s.short[lang]}</p>
          {s.details && <p>{s.details[lang]}</p>}
          {s.price?.vat === 'net' && <p>{d.vatNote}</p>}
          <Buttons p={s} d={d} lang={lang} section="studios" />
        </div>
        <div className="facts-box">
          <h2>{d.before}</h2>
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
      {s.rates && (
        <section className="wrap rates">
          <h2>{d.price}</h2>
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
                    <td>{ft(gross(r.day), lang)}</td>
                    <td>{ft(gross(r.off), lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      <Neighbours p={s} d={d} lang={lang} section="studios" />
      <KnightAd lang={lang} d={d} />
      <TopicLinks topics={topicsWith('studios', slug)} title={d.moreTopics} lang={lang} />
      <div className="wrap">
        <Source p={s} d={d} lang={lang} />
      </div>
    </main>
  );
}
