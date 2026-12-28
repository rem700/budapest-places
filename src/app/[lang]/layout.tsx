import '@fontsource-variable/sofia-sans';
import '../globals.css';
import { Analytics } from '@/components/Analytics';
import { Footer } from '@/components/Footer';
import { cafes } from '@/data/cafes';
import { fun } from '@/data/fun';
import { studios } from '@/data/studios';
import { assertValid } from '@/data/validate';
import { dict, langs, type Lang, pick } from '@/lib/i18n';
import { site } from '@/lib/site';

// Stops the build when a place has a typo in it
assertValid(studios);
assertValid(cafes);
assertValid(fun);

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export default async function L({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html lang={lang}>
      <body>
        {children}
        <Footer lang={lang as Lang} />
        {site.analyticsId && (
          <Analytics
            id={site.analyticsId}
            lang={lang as Lang}
            texts={pick(dict[lang as Lang], 'cookieTitle', 'cookieText', 'cookieYes', 'cookieNo', 'cookieMore')}
          />
        )}
      </body>
    </html>
  );
}
