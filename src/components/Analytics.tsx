'use client';
import { useEffect, useState } from 'react';
import { PageLink } from '@/components/PageLink';
import {
  type Consent,
  forgetVisitor,
  readConsent,
  SETTINGS_EVENT,
  startAnalytics,
  trackClicks,
  writeConsent,
} from '@/lib/analytics';
import type { Dict, Lang } from '@/lib/i18n';

type Texts = Pick<Dict, 'cookieTitle' | 'cookieText' | 'cookieYes' | 'cookieNo' | 'cookieMore'>;

/** Nothing is loaded from Google until the visitor agrees. Both answers take one click. */
export function Analytics({ id, lang, texts }: { id: string; lang: Lang; texts: Texts }) {
  const [asking, setAsking] = useState(false);
  useEffect(() => {
    const consent = readConsent();
    if (consent === 'yes') startAnalytics(id);
    // The answer is known only in the browser, so the first render cannot show the banner
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (consent === null) setAsking(true);
    const open = () => setAsking(true);
    window.addEventListener(SETTINGS_EVENT, open);
    document.addEventListener('click', trackClicks);
    return () => {
      window.removeEventListener(SETTINGS_EVENT, open);
      document.removeEventListener('click', trackClicks);
    };
  }, [id]);
  if (!asking) return null;

  const answer = (consent: Consent) => {
    writeConsent(consent);
    setAsking(false);
    if (consent === 'yes') startAnalytics(id);
    else forgetVisitor(id);
  };
  return (
    <section className="consent" aria-labelledby="consent-title">
      <div className="line" aria-hidden>
        <span className="pin" />
        <span className="pin cafe" />
        <span className="pin fun" />
      </div>
      <h2 id="consent-title">{texts.cookieTitle}</h2>
      <p>
        {texts.cookieText} <PageLink href={`/${lang}/privacy/`}>{texts.cookieMore}</PageLink>
      </p>
      <div className="answers">
        <button className="btn dark" onClick={() => answer('no')}>
          {texts.cookieNo}
        </button>
        <button className="btn dark" onClick={() => answer('yes')}>
          {texts.cookieYes}
        </button>
      </div>
    </section>
  );
}
export function CookieSettings({ label }: { label: string }) {
  return <button onClick={() => window.dispatchEvent(new Event(SETTINGS_EVENT))}>{label}</button>;
}
