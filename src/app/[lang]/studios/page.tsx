import { Header } from '@/components/Header';
import { StudioCatalog } from '@/components/catalog/StudioCatalog';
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
      <div className="band-y">
        <Header lang={lang} path="studios/" active="studios" />
      </div>
      <main id="main">
        <div className="band-y">
          <div className="wrap band">
            <h1>{d.studiosH1}</h1>
            <p>{d.studiosIntro}</p>
          </div>
        </div>
        <div className="wrap pad">
          <StudioCatalog
            rows={studioRows(d, lang)}
            filters={filterLabels(studioFilters, d)}
            texts={pick(d, 'found', 'of', 'empty', 'reset', 'sort', 'cheap', 'dear')}
          />
        </div>
      </main>
    </>
  );
}
