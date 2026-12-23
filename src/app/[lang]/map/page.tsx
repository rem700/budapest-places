import { Header } from '@/components/Shell';
import { NearMap } from '@/components/NearMap';
import { dict, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const d = dict[lang];
  return meta(lang, 'map/', d.near, d.title);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  return (
    <>
      <Header lang={lang} path="map/" active="map" />
      <main id="main" className="wrap">
        <NearMap lang={lang} />
      </main>
    </>
  );
}
