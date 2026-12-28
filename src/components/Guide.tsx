import type { Lang } from '@/lib/i18n';
import { guideFor } from '@/lib/guide';

/** Answers to common questions, below the list so that the places stay first. */
export function Guide({ of, lang, slugs }: { of: string; lang: Lang; slugs?: ReadonlySet<string> }) {
  const answers = guideFor(of, lang, slugs);
  if (answers.length === 0) return null;
  return (
    <section className="wrap guide">
      {answers.map(([question, answer]) => (
        <div key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </div>
      ))}
    </section>
  );
}
