import { Header } from '@/components/Header';
import { CafeCatalog } from '@/components/catalog/CafeCatalog';
import { Picture } from '@/components/Picture';
import { dict, type Lang, pick } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { filterLabels, cafeFilters, cafeRows } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'coffee/', d.coffeeTitle, d.coffeeIntro);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return (
    <>
      <main id="main">
        <div className="band-leaf list-top">
          <Header lang={lang} path="coffee/" active="coffee" />
          <div className="wrap list-head">
            <div>
              <h1>{d.coffeeTitle}</h1>
              <p>{d.coffeeIntro}</p>
            </div>
            <Picture name="latte" d={d} first />
          </div>
        </div>
        <div className="wrap pad">
          <CafeCatalog
            rows={cafeRows(d, lang)}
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
      </main>
    </>
  );
}
