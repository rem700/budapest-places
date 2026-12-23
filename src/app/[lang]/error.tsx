'use client';
import { useParams } from 'next/navigation';
import { Failure } from '@/components/Failure';

// Kept here and not in the dictionaries, so that browsers do not load every language for a page that is almost never seen
const texts = {
  hu: ['Az oldal nem töltődött be', 'Lehet, hogy megszakadt a kapcsolat, vagy épp frissült az oldal.', 'Újratöltés'],
  en: ['The page did not load', 'The connection may have dropped, or the site has just been updated.', 'Reload'],
  ru: ['Страница не загрузилась', 'Возможно, пропала связь или сайт только что обновился.', 'Обновить страницу'],
} as const;

export default function PageError() {
  const { lang } = useParams<{ lang: string }>();
  const [title, text, action] = texts[lang as keyof typeof texts] ?? texts.en;
  return <Failure title={title} text={text} action={action} />;
}
