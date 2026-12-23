import { en } from './en';
import { hu } from './hu';
import { ru, type Dict } from './ru';

export const langs = ['hu', 'en', 'ru'] as const;
export type Lang = (typeof langs)[number];
export type { Dict };

/** All texts. Import it in server components only and pass the needed ones down, so browsers get one language. */
export const dict: Record<Lang, Dict> = { hu, en, ru };

export function pick<K extends keyof Dict>(d: Dict, ...keys: K[]): Pick<Dict, K> {
  return Object.fromEntries(keys.map((k) => [k, d[k]])) as Pick<Dict, K>;
}
