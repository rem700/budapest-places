import { Buttons, Neighbours, Source, Top } from '@/components/Detail';
import { KnightAd } from '@/components/KnightAd';
import { JsonLd } from '@/components/JsonLd';
import { TopicLinks } from '@/components/TopicLinks';
import { fun } from '@/data/fun';
import { dict, langs, type Lang } from '@/lib/i18n';
import { breadcrumbJsonLd, placeJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicsWith } from '@/lib/topics';
import { funSnippet } from '@/lib/placeMeta';
import { activityText } from '@/lib/places';
import { costLabel } from '@/lib/price';
type P = { params: Promise<{ lang: Lang; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => fun.map((f) => ({ lang, slug: f.slug })));
const get = (slug: string) => fun.find((f) => f.slug === slug)!;
export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params;
  const f = get(slug);
  const { title, description } = funSnippet(f, dict[lang], lang);
  return meta(lang, `fun/${slug}/`, title, description);
}
export default async function Page({ params }: P) {
  const { lang, slug } = await params;
  const d = dict[lang];
  const f = get(slug);
  const cost = costLabel(f, d, lang);
  const facts = [
    [d.activity, activityText(f, d, lang)],
    [d.hours, f.hours?.[lang] ?? d.unknown],
    [d.booking, f.booking === null ? d.unknown : f.booking ? d.bookingYes : d.bookingNo],
    [d.age, f.minAge === null ? d.unknown : d.ageFrom.replace('{n}', String(f.minAge))],
  ] as const;
  return (
    <main id="main" className="place">
      <JsonLd data={placeJsonLd(f, 'fun', lang, f.cost ? cost.big : undefined)} />
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: d.funTitle, path: 'fun/' },
          { name: f.name, path: `fun/${slug}/` },
        ])}
      />
      <Top p={f} d={d} lang={lang} section="fun">
        <div className="price">
          <strong>{cost.big}</strong>
          <span>{cost.note || d.cost}</span>
        </div>
      </Top>
      <div className="wrap place-body">
        <div className="place-text">
          <p className="lead">{f.short[lang]}</p>
          {f.details && <p>{f.details[lang]}</p>}
          <Buttons p={f} d={d} lang={lang} section="fun" />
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
      <Neighbours p={f} d={d} lang={lang} section="fun" />
      <KnightAd lang={lang} d={d} />
      <TopicLinks topics={topicsWith('fun', slug)} title={d.moreTopics} lang={lang} />
      <div className="wrap">
        <Source p={f} d={d} lang={lang} />
      </div>
    </main>
  );
}
