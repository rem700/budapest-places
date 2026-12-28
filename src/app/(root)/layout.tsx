import '../globals.css';
import type { Metadata } from 'next';
import { dict } from '@/lib/i18n';
import { languageAlternates } from '@/lib/meta';
import { absoluteUrl, site } from '@/lib/site';

// The bare address sends visitors to their language, so search engines are pointed to the language versions
export const metadata: Metadata = {
  title: site.name,
  description: dict.en.title,
  robots: site.indexing ? undefined : { index: false },
  alternates: { canonical: absoluteUrl('en'), languages: languageAlternates('') },
};
export default function L({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
