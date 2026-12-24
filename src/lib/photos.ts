import type { Dict } from './i18n';

type Photo = {
  width: number;
  height: number;
  alt: keyof Dict;
  title: string;
  author: string;
  licence: string;
  url: string;
};
const commons = 'https://commons.wikimedia.org/wiki/File:';

/** Pictures of the city and of the craft, never of the listed places. Each one keeps its author and licence for the footer. */
export const photos = {
  tram: {
    width: 1905,
    height: 827,
    alt: 'altTram',
    title: 'Ganz tram',
    author: 'Felix König',
    licence: 'CC BY 3.0',
    url: `${commons}Ganz_tram_Budapest_September_2013.JPG`,
  },
  bridge: {
    width: 1181,
    height: 786,
    alt: 'altBridge',
    title: 'Liberty Bridge 5',
    author: 'kallerna',
    licence: 'CC BY-SA 4.0',
    url: `${commons}Liberty_Bridge_5.jpg`,
  },
  river: {
    width: 1285,
    height: 786,
    alt: 'altRiver',
    title: 'Liberty Bridge Budapest 2',
    author: 'kallerna',
    licence: 'CC BY-SA 4.0',
    url: `${commons}Liberty_Bridge_Budapest_2.jpg`,
  },
  evening: {
    width: 1374,
    height: 786,
    alt: 'altEvening',
    title: 'Budapest in the Evening',
    author: 'Mgimelfarb',
    licence: 'CC BY-SA 4.0',
    url: `${commons}Budapest_in_the_Evening.jpg`,
  },
  cove: {
    width: 1181,
    height: 786,
    alt: 'altCove',
    title: 'Infinity cove studio',
    author: 'Dipeshsilwal',
    licence: 'CC BY-SA 4.0',
    url: `${commons}Infinity-cove-studio.jpg`,
  },
  lightbox: {
    width: 1165,
    height: 770,
    alt: 'altLight',
    title: 'Estúdio fotográfico',
    author: 'Núcleo Editorial',
    licence: 'CC BY 2.0',
    url: `${commons}Est%C3%BAdio_fotogr%C3%A1fico_(17315350385).jpg`,
  },
  v60: {
    width: 634,
    height: 634,
    alt: 'altV60',
    title: 'V60 bloom',
    author: 'Indigo.udm',
    licence: 'CC BY 4.0',
    url: `${commons}Tasty_Coffee_pourover_V60_bloom_2025.jpg`,
  },
  latte: {
    width: 700,
    height: 700,
    alt: 'altLatte',
    title: 'Latte art',
    author: 'Drew Coffman',
    licence: 'CC0',
    url: `${commons}Two_Hands_Cafe_latte_art_(Unsplash).jpg`,
  },
} as const satisfies Record<string, Photo>;
export type PhotoName = keyof typeof photos;
