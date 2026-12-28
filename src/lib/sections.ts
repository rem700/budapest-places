import type { PlaceKind } from './nearest';

/** The catalogues, in the order of the menu. The names are also the addresses and the keys of the texts. */
export const sections = ['studios', 'coffee', 'fun'] as const;
export type Section = (typeof sections)[number];
export const bands = { studios: 'band-soft', coffee: 'band-leaf', fun: 'band-rose' } as const satisfies Record<
  Section,
  string
>;
export const kindOf = { studios: 'studio', coffee: 'cafe', fun: 'fun' } as const satisfies Record<Section, PlaceKind>;
