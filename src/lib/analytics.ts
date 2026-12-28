import { storage } from './storage';

// Google Analytics 4. Works only in the browser and only after consent.
export type Consent = 'yes' | 'no';
export const SETTINGS_EVENT = 'budaspots:cookie-settings';
const KEY = 'statistics-consent';

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function readConsent(): Consent | null {
  const value = storage('localStorage').get(KEY);
  return value === 'yes' || value === 'no' ? value : null;
}
export const writeConsent = (consent: Consent) => storage('localStorage').set(KEY, consent);

const setDisabled = (id: string, disabled: boolean) => Object.assign(window, { [`ga-disable-${id}`]: disabled });

export function startAnalytics(id: string) {
  setDisabled(id, false);
  if (window.gtag) return;
  const layer = (window.dataLayer ??= []);
  // gtag.js reads the `arguments` object itself, an array would be ignored
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    layer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(script);
}
/** Stops the statistics and removes its cookies. */
export function forgetVisitor(id: string) {
  setDisabled(id, true);
  const domains = ['', `; domain=${location.hostname}`, `; domain=.${location.hostname}`];
  for (const cookie of document.cookie.split('; ')) {
    const [name = ''] = cookie.split('=');
    if (!name.startsWith('_ga')) continue;
    for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}
/** The three things a visitor does with a place: opens its website, asks for directions or calls. */
export function trackClicks(event: MouseEvent) {
  const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-action]') : null;
  if (!link || readConsent() !== 'yes') return;
  const { action, place } = link.dataset;
  window.gtag?.('event', `place_${action}`, { place });
}
