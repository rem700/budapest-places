export const langs = ['hu', 'en', 'ru'] as const;
export type Lang = (typeof langs)[number];
