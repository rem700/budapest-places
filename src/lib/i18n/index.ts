import { de } from './de';
import { en } from './en';
import { hu } from './hu';
import { langs, type Lang } from './langs';
import { ru, type Dict } from './ru';

export { langs, type Lang };
export type { Dict };

/** All texts. Import it in server components only and pass the needed ones down, so browsers get one language. */
export const dict: Record<Lang, Dict> = { hu, en, de, ru };

export function pick<K extends keyof Dict>(d: Dict, ...keys: K[]): Pick<Dict, K> {
  return Object.fromEntries(keys.map((k) => [k, d[k]])) as Pick<Dict, K>;
}
