import { CafeCard } from '@/components/catalog/CafeCard';
import { PlaceRow } from '@/components/catalog/PlaceRow';
import { Guide } from '@/components/Guide';
import { Header } from '@/components/Header';
import { KnightAd } from '@/components/KnightAd';
import { JsonLd } from '@/components/JsonLd';
import { PageLink } from '@/components/PageLink';
import { TopicLinks } from '@/components/TopicLinks';
import { dict, langs, type Lang } from '@/lib/i18n';
import { breadcrumbJsonLd, listJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { cafeRows, funRows, slugOf, studioRows } from '@/lib/places';
import { bands } from '@/lib/sections';
import { topics, topicsOf } from '@/lib/topics';

type P = { params: Promise<{ lang: Lang; topic: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => langs.flatMap((lang) => topics.map((t) => ({ lang, topic: t.slug })));
const get = (slug: string) => topics.find((t) => t.slug === slug)!;

export async function generateMetadata({ params }: P) {
  const { lang, topic } = await params;
  const t = get(topic);
  const { h1, lead } = t.text(lang);
  // District headings do not name the city, so the title does
  const title = t.district ? `${h1}, ${dict[lang].city}` : h1;
  return meta(lang, `${topic}/`, title, `${lead} ${dict[lang].listed}: ${t.slugs.size}.`);
}
export default async function Page({ params }: P) {
  const { lang, topic } = await params;
  const d = dict[lang];
  const t = get(topic);
  const { h1, lead } = t.text(lang);
  const here = (row: { href: string }) => t.slugs.has(slugOf(row.href));
  const cafes = t.section === 'coffee' ? cafeRows(d, lang).filter(here) : [];
  const rows =
    t.section === 'coffee' ? [] : (t.section === 'studios' ? studioRows(d, lang) : funRows(d, lang)).filter(here);
  return (
    <main id="main">
      <JsonLd
        data={breadcrumbJsonLd(lang, [
          { name: d[t.section], path: `${t.section}/` },
          { name: h1, path: `${topic}/` },
        ])}
      />
      <JsonLd data={listJsonLd(h1, [...cafes, ...rows])} />
      <div className={bands[t.section]}>
        <Header lang={lang} path={`${topic}/`} active={t.section} />
        <div className="wrap topic-head">
          <PageLink className="back" href={`/${lang}/${t.section}/`}>
            {d.back}
          </PageLink>
          <h1>{h1}</h1>
          <p>{lead}</p>
        </div>
      </div>
      <div className={t.section === 'fun' ? 'wrap pad red' : 'wrap pad'}>
        {cafes.length > 0 && (
          <ul className="cards">
            {cafes.map((row) => (
              <CafeCard key={row.href} row={row} texts={d} />
            ))}
          </ul>
        )}
        {rows.length > 0 && (
          <ul className="list">
            {rows.map((row) => (
              <PlaceRow key={row.href} row={row} />
            ))}
          </ul>
        )}
      </div>
      {t.section !== 'coffee' && <KnightAd lang={lang} d={d} />}
      <Guide of={topic} lang={lang} slugs={t.slugs} />
      <TopicLinks topics={topicsOf(t.section).filter((x) => x !== t)} title={d.moreTopics} lang={lang} />
    </main>
  );
}
