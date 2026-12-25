import { Header } from '@/components/Header';
import { FunCatalog } from '@/components/catalog/FunCatalog';
import { Picture } from '@/components/Picture';
import { dict, type Lang, pick } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { filterLabels, funFilters, funRows } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'fun/', d.funTitle, d.funIntro);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return (
    <>
      <main id="main">
        <div className="band-rose list-top">
          <Header lang={lang} path="fun/" active="fun" />
          <div className="wrap list-head">
            <div>
              <h1>{d.funTitle}</h1>
              <p>{d.funIntro}</p>
            </div>
            <Picture name="pinball" d={d} first />
          </div>
        </div>
        <div className="wrap pad">
          <FunCatalog
            rows={funRows(d, lang)}
            filters={filterLabels(funFilters, d)}
            texts={pick(d, 'found', 'of', 'empty', 'reset', 'district', 'anyDistrict', 'showAll')}
          />
        </div>
      </main>
    </>
  );
}
