import { Header } from '@/components/Header';
import { StudioCatalog } from '@/components/catalog/StudioCatalog';
import { Picture } from '@/components/Picture';
import { dict, type Lang, pick } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { filterLabels, studioFilters, studioRows } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'studios/', d.studiosH1, d.studiosIntro);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return (
    <>
      <main id="main">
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
            rows={studioRows(d, lang)}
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
      </main>
    </>
  );
}
