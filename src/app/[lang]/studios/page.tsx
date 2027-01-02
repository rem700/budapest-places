import { Guide } from '@/components/Guide';
import { Header } from '@/components/Header';
import { StudioCatalog } from '@/components/catalog/StudioCatalog';
import { KnightAd } from '@/components/KnightAd';
import { JsonLd } from '@/components/JsonLd';
import { Picture } from '@/components/Picture';
import { TopicLinks } from '@/components/TopicLinks';
import { dict, type Lang, pick } from '@/lib/i18n';
import { listJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicsOf } from '@/lib/topics';
import { filterLabels, studioFilters, studioRows } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'studios/', d.studiosTitle, d.studiosMeta);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  const rows = studioRows(d, lang);
  return (
    <>
      <main id="main">
        <JsonLd data={listJsonLd(d.studiosH1, rows)} />
        <div className="band-soft list-top">
          <Header lang={lang} path="studios/" active="studios" />
          <div className="wrap list-head">
            <div>
              <h1>{d.studiosH1}</h1>
              <p>{d.studiosIntro}</p>
            </div>
            <Picture name="studio" d={d} first />
          </div>
        </div>
        <div className="wrap pad">
          <StudioCatalog
            rows={rows}
            filters={filterLabels(studioFilters, d)}
            texts={pick(
              d,
              'found',
              'of',
              'empty',
              'reset',
              'district',
              'anyDistrict',
              'showAll',
              'sort',
              'cheap',
              'dear',
            )}
          />
        </div>
        <KnightAd lang={lang} d={d} />
        <Guide of="studios" lang={lang} />
        <TopicLinks topics={topicsOf('studios')} title={d.moreTopics} lang={lang} />
      </main>
    </>
  );
}
