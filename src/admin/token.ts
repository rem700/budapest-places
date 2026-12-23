const KEY = 'admin-github-token';
const stores = () => [window.sessionStorage, window.localStorage];

export const savedToken = () =>
  stores()
    .map((s) => s.getItem(KEY))
    .find(Boolean) ?? '';
export function saveToken(token: string, remember: boolean) {
  forgetToken();
  (remember ? window.localStorage : window.sessionStorage).setItem(KEY, token);
}
export const forgetToken = () => stores().forEach((s) => s.removeItem(KEY));
