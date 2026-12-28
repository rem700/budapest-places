import { Header } from '@/components/Header';
import { NearMap } from '@/components/map/NearMap';
import { mapTexts } from '@/components/map/texts';
import { dict, type Lang, pick } from '@/lib/i18n';
import { meta } from '@/lib/meta';
import { mapPlaces } from '@/lib/places';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'map/', d.mapSeo, d.mapMeta);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  return (
    <>
      <Header lang={lang} path="map/" active="map" />
      <main id="main" className="wrap map-page">
        <NearMap places={mapPlaces(dict[lang], lang)} texts={pick(dict[lang], ...mapTexts)} lang={lang} />
      </main>
    </>
  );
}
