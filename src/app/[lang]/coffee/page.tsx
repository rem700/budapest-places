import { Guide } from '@/components/Guide';
import { Header } from '@/components/Header';
import { CafeCatalog } from '@/components/catalog/CafeCatalog';
import { JsonLd } from '@/components/JsonLd';
import { Picture } from '@/components/Picture';
import { TopicLinks } from '@/components/TopicLinks';
import { dict, type Lang, pick } from '@/lib/i18n';
import { listJsonLd } from '@/lib/jsonld';
import { meta } from '@/lib/meta';
import { topicsOf } from '@/lib/topics';
import { filterLabels, cafeFilters, cafeRows } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'coffee/', d.coffeeH1, d.coffeeMeta);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  const rows = cafeRows(d, lang);
  return (
    <>
      <main id="main">
        <JsonLd data={listJsonLd(d.coffeeH1, rows)} />
        <div className="band-leaf list-top">
          <Header lang={lang} path="coffee/" active="coffee" />
          <div className="wrap list-head">
            <div>
              <h1>{d.coffeeH1}</h1>
              <p>{d.coffeeIntro}</p>
            </div>
            <Picture name="latte" d={d} first />
          </div>
        </div>
        <div className="wrap pad">
          <CafeCatalog
            rows={rows}
            filters={filterLabels(cafeFilters, d)}
            texts={pick(
              d,
              'found',
              'of',
              'empty',
              'reset',
              'district',
              'anyDistrict',
              'showAll',
              'beans',
              'brew',
              'extra',
            )}
          />
        </div>
        <Guide of="coffee" lang={lang} />
        <TopicLinks topics={topicsOf('coffee')} title={d.moreTopics} lang={lang} />
      </main>
    </>
  );
}
