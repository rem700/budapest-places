'use client';
import { useParams } from 'next/navigation';
import { Failure } from '@/components/Failure';
import type { Lang } from '@/lib/i18n';

// Kept here and not in the dictionaries, so that browsers do not load every language for a page that is almost never seen
const texts = {
  hu: ['Az oldal nem töltődött be', 'Lehet, hogy megszakadt a kapcsolat, vagy épp frissült az oldal.', 'Újratöltés'],
  en: ['The page did not load', 'The connection may have dropped, or the site has just been updated.', 'Reload'],
  de: [
    'Die Seite wurde nicht geladen',
    'Vielleicht ist die Verbindung abgebrochen, oder die Website wurde gerade aktualisiert.',
    'Neu laden',
  ],
  ru: ['Страница не загрузилась', 'Возможно, пропала связь или сайт только что обновился.', 'Обновить страницу'],
} as const satisfies Record<Lang, readonly string[]>;

export default function PageError() {
  const { lang } = useParams<{ lang: string }>();
  const [title, text, action] = texts[lang as keyof typeof texts] ?? texts.en;
  return <Failure title={title} text={text} action={action} />;
}
