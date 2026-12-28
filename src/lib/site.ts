// Main site settings. Edit them here.
const indexing = process.env.ALLOW_INDEXING === 'yes'; // search engines stay out until launch
const siteUrl = process.env.SITE_URL?.replace(/\/+$/, '');

if (indexing && !siteUrl) {
  throw new Error(
    'ALLOW_INDEXING=yes needs SITE_URL, otherwise every page would point search engines to a placeholder address.',
  );
}
if (siteUrl && !/^https:\/\/[^/]+/.test(siteUrl)) {
  throw new Error(`SITE_URL must start with https://, got "${siteUrl}"`);
}

export const site = {
  name: 'Budaspots',
  url: siteUrl ?? 'https://example.com',
  contactEmail: 'dmitryzar.rem700@gmail.com', // shown on the home page and on the privacy page
  // Google Analytics 4. Only for the published site, so local copies do not add visits.
  // Without a number there is no statistics and no cookie banner
  analyticsId: process.env.GA_ID ?? (indexing ? 'G-744L9THM8M' : ''),
  indexing,
  repo: { owner: 'rem700', name: 'budapest-places', branch: 'main' }, // the admin page saves places here
};

/** Absolute address of a page. `path` has no leading slash and ends with one. */
export const absoluteUrl = (lang: string, path = '') => `${site.url}/${lang}/${path}`;
