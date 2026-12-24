import '@fontsource-variable/sofia-sans';
import '@fontsource-variable/sofia-sans-extra-condensed';
import '../globals.css';
import { Footer } from '@/components/Footer';
import { cafes } from '@/data/cafes';
import { studios } from '@/data/studios';
import { assertValid } from '@/data/validate';
import { langs, type Lang } from '@/lib/i18n';

// Stops the build when a place has a typo in it
assertValid(studios);
assertValid(cafes);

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
      </body>
    </html>
  );
}
