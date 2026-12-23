import { PageLink } from '@/components/PageLink';
import { dict, langs } from '@/lib/i18n';
import { site } from '@/lib/site';
// Открывает версию на языке браузера, без JavaScript показывает выбор языка
const base = process.env.BASE_PATH || '';
const script = `var a=(navigator.languages||[navigator.language||'']).map(function(x){return x.slice(0,2)}),k=${JSON.stringify(langs)},l=a.find(function(x){return k.indexOf(x)>-1})||'en';location.replace('${base}/'+l+'/')`;
export default function Page() {
  return (
    <main className="wrap" style={{ paddingBlock: 60 }}>
      <script dangerouslySetInnerHTML={{ __html: script }} />
      <h1 style={{ fontSize: 60 }}>{site.name}</h1>
      <p style={{ display: 'flex', gap: 14, marginTop: 24 }}>
        {langs.map((l) => (
          <PageLink key={l} className="btn" href={`/${l}/`}>
            {dict[l].langName}
          </PageLink>
        ))}
      </p>
    </main>
  );
}
