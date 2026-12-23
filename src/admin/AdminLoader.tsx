'use client';
import dynamic from 'next/dynamic';

// The page depends on the key saved in the browser, so there is nothing to prerender
export const AdminLoader = dynamic<{ autoDeploy: boolean }>(() => import('./Admin'), {
  ssr: false,
  loading: () => <p>Загружаю…</p>,
});
