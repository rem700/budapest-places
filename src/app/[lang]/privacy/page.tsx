import { Header } from '@/components/Header';
import type { Lang } from '@/lib/i18n';
import { privacyDate, privacyTexts } from '@/lib/i18n/privacy';
import { longDate } from '@/lib/dates';
import { meta } from '@/lib/meta';
import { site } from '@/lib/site';

type P = { params: Promise<{ lang: Lang }> };
export async function generateMetadata({ params }: P) {
  const { lang } = await params;
  const { title, sections } = privacyTexts[lang];
  return meta(lang, 'privacy/', title, `${title}: ${sections.map(([name]) => name).join(', ')}.`);
}
export default async function Page({ params }: P) {
  const { lang } = await params;
  const { title, updated, sections } = privacyTexts[lang];
  return (
    <>
      <Header lang={lang} path="privacy/" />
      <main id="main" className="wrap privacy">
        <h1>{title}</h1>
        {sections.map(([name, text]) => {
          const [before, after] = text.split('{email}');
          return (
            <section key={name}>
              <h2>{name}</h2>
              <p>
                {before}
                {after !== undefined && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
                {after}
              </p>
            </section>
          );
        })}
        <p>
          {updated}: {longDate(privacyDate, lang)}.
        </p>
      </main>
    </>
  );
}
