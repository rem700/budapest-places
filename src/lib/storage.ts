/** Browser storage that never throws. Reading it fails when the visitor has blocked site data. */
export const storage = (kind: 'localStorage' | 'sessionStorage') => {
  const attempt = <T>(action: (s: Storage) => T): T | null => {
    try {
      return action(window[kind]);
    } catch {
      return null;
    }
  };
  return {
    get: (key: string) => attempt((s) => s.getItem(key)),
    set: (key: string, value: string) => attempt((s) => s.setItem(key, value)),
    remove: (key: string) => attempt((s) => s.removeItem(key)),
  };
};
