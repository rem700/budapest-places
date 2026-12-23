import { storage } from '@/lib/storage';

const KEY = 'admin-github-token';
const session = storage('sessionStorage');
const local = storage('localStorage');

export const savedToken = () => session.get(KEY) || local.get(KEY) || '';
export function forgetToken() {
  session.remove(KEY);
  local.remove(KEY);
}
/** When the browser refuses to store the key, it simply lives until the page is closed. */
export function saveToken(token: string, remember: boolean) {
  forgetToken();
  (remember ? local : session).set(KEY, token);
}
