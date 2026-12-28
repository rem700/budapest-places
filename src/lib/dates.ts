import type { Lang } from './i18n';

/** "25 December 2026" without a final dot: Hungarian dates have one, and a sentence would end with two. */
export const longDate = (iso: string, lang: Lang) =>
  new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(iso))
    .replace(/\.$/, '');
