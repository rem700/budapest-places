import { Header } from '@/components/Shell';
import { StudioList } from '@/components/StudioList';
import { dict, type Lang } from '@/lib/i18n';
import { meta } from '@/lib/meta';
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
          <StudioList lang={lang} />
        </div>
      </main>
    </>
  );
}
