import type { Lang } from '@/lib/i18n';
import type { Topic } from '@/lib/topics';
import { PageLink } from './PageLink';

/** Links to topic pages. They also show search engines how the pages belong together. */
export function TopicLinks({ topics, title, lang }: { topics: readonly Topic[]; title: string; lang: Lang }) {
  if (topics.length === 0) return null;
  return (
    <nav className="wrap topics" aria-label={title}>
      <h2>{title}</h2>
      <ul>
        {topics.map((t) => (
          <li key={t.slug}>
            <PageLink href={`/${lang}/${t.slug}/`}>{t.text(lang).h1}</PageLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
