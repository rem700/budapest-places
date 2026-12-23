import { Header } from '@/components/Shell';
import { CafeList } from '@/components/CafeList';
import { dict, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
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
          <CafeList lang={lang} />
        </div>
      </main>
    </>
  );
}
