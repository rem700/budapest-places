import '@fontsource-variable/sofia-sans';
import '@fontsource-variable/sofia-sans-extra-condensed';
import '../globals.css';
import './admin.css';
import { site } from '@/lib/site';

export const metadata = { title: `Управление местами, ${site.name}`, robots: { index: false, follow: false } };
export default function L({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="admin">{children}</body>
    </html>
  );
}
