import { Guide } from '@/components/Guide';
import { Header } from '@/components/Header';
import { FunCatalog } from '@/components/catalog/FunCatalog';
import { KnightAd } from '@/components/KnightAd';
import { JsonLd } from '@/components/JsonLd';
import { Picture } from '@/components/Picture';
import { TopicLinks } from '@/components/TopicLinks';
import { dict, type Lang, pick } from '@/lib/i18n';
import { listJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicsOf } from '@/lib/topics';
import { filterLabels, funFilters, funRows } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'fun/', d.funSeo, d.funMeta);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  const rows = funRows(d, lang);
  return (
    <>
      <main id="main">
        <JsonLd data={listJsonLd(d.funH1, rows)} />
        <div className="band-rose list-top">
          <Header lang={lang} path="fun/" active="fun" />
          <div className="wrap list-head">
            <div>
              <h1>{d.funH1}</h1>
              <p>{d.funIntro}</p>
            </div>
            <Picture name="pinball" d={d} first />
          </div>
        </div>
        <div className="wrap pad">
          <FunCatalog
            rows={rows}
            filters={filterLabels(funFilters, d)}
            texts={pick(d, 'found', 'of', 'empty', 'reset', 'district', 'anyDistrict', 'showAll')}
          />
        </div>
        <KnightAd lang={lang} d={d} />
        <Guide of="fun" lang={lang} />
        <TopicLinks topics={topicsOf('fun')} title={d.moreTopics} lang={lang} />
      </main>
    </>
  );
}
