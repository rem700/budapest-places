import '@fontsource-variable/sofia-sans';
import '@fontsource-variable/sofia-sans-extra-condensed';
import './globals.css';
import { PageLink } from '@/components/PageLink';
import { dict, langs } from '@/lib/i18n';
import { site } from '@/lib/site';

export const metadata = { title: `404 | ${site.name}`, robots: { index: false } };

// The address says nothing reliable about the language here, so all of them are shown
export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main className="wrap missing">
          <h1>404</h1>
          <ul>
            {langs.map((l) => (
              <li key={l} lang={l}>
                <p>{dict[l].notFound}</p>
                <PageLink className="btn" href={`/${l}/`}>
                  {dict[l].toHome}
                </PageLink>
              </li>
            ))}
          </ul>
        </main>
      </body>
    </html>
  );
}
