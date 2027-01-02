import type { Dict } from './i18n';

type Photo = { width: number; height: number; alt: keyof Dict };

/** Free stock pictures of the city and of the craft, never of the listed places. No credit is required. */
export const photos = {
  bridge: { width: 1842, height: 800, alt: 'altBridge' },
  river: { width: 1307, height: 820, alt: 'altRiver' },
  street: { width: 1210, height: 790, alt: 'altStreet' },
  softbox: { width: 640, height: 752, alt: 'altSoftbox' },
  studio: { width: 1416, height: 792, alt: 'altStudio' },
  coffee: { width: 800, height: 800, alt: 'altCoffee' },
  latte: { width: 700, height: 700, alt: 'altLatte' },
  pinball: { width: 1330, height: 883, alt: 'altPinball' },
  knight: { width: 460, height: 440, alt: 'altKnight' }, // from budapestknight.eu, for the advertisement
  darts: { width: 800, height: 875, alt: 'altDarts' },
} as const satisfies Record<string, Photo>;
export type PhotoName = keyof typeof photos;
