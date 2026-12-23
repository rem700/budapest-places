import '@fontsource-variable/sofia-sans';
import '@fontsource-variable/sofia-sans-condensed';
import '../globals.css';
import { langs } from '@/lib/i18n';
export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));
export default async function L({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <html lang={lang}><body>{children}</body></html>;
}
