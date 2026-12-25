export const langs = ['hu', 'en', 'de', 'ru'] as const;
export type Lang = (typeof langs)[number];
