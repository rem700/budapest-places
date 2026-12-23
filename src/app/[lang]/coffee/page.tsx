import { Header } from '@/components/Header';
import { CafeCatalog } from '@/components/catalog/CafeCatalog';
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
      <div className="band-g">
        <Header lang={lang} path="coffee/" active="coffee" />
      </div>
      <main id="main">
        <div className="band-g">
          <div className="wrap band">
            <h1>{d.coffeeTitle}</h1>
            <p>{d.coffeeIntro}</p>
          </div>
        </div>
        <div className="wrap pad">
          <CafeCatalog
            rows={cafeRows(d, lang)}
            filters={filterLabels(cafeFilters, d)}
            texts={pick(d, 'found', 'of', 'empty', 'reset', 'beans', 'brew', 'extra')}
          />
        </div>
      </main>
    </>
  );
}
