import type { Cafe, Text } from './types';
const checked = '2026-12-22';
const HU = { label: 'Hungary Unlocked', url: 'https://hungaryunlocked.com/specialty-coffee-budapest-guide/' };
const EX = { label: 'extract.coffee', url: 'https://extract.coffee/city/budapest' };
const BA = { label: 'BrewAtlas', url: 'https://brewatlas.co/blog/best-specialty-coffee-shops-budapest' };
const BE = { label: 'Bee An Coffee', url: 'https://beeancoffee.com/city-guides/specialty-coffee-guide-to-budapest/' };
const same = (t: string): Text => ({ hu: t, en: t, ru: t });
const own: Text = { hu: 'saját pörkölés', en: 'roasts its own', ru: 'своя обжарка' };
const base = { website: null, checked, visited: false, wifi: null, laptop: null, dogs: null, terrace: null, ownRoast: false };

export const cafes: Cafe[] = [
  { ...base, slug: 'mantra', name: 'Mantra', district: 'V', address: 'Veres Pálné u. 17', lat: 47.49011, lng: 19.05683, sources: [HU, EX], beans: own, ownRoast: true, brew: ['V60', 'Chemex', 'AeroPress', 'Gina', 'cold brew'], wifi: true },
  { ...base, slug: 'espresso-embassy', name: 'Espresso Embassy', district: 'V', address: 'Arany János u. 15', lat: 47.50179, lng: 19.05005, sources: [HU, EX], beans: { hu: 'Casino Mocca és vendégpörkölők', en: 'Casino Mocca and guest roasters', ru: 'Casino Mocca и гости' }, brew: ['espresso', 'filter'], wifi: true, laptop: { hu: 'nem minden asztalnál', en: 'not at every table', ru: 'не за всеми столами' } },
  { ...base, slug: 'kontakt', name: 'Kontakt', district: 'V', address: 'Károly krt. 22', lat: 47.49568, lng: 19.05801, sources: [HU], beans: { hu: 'változó európai pörkölők', en: 'rotating European roasters', ru: 'обжарщики меняются' }, brew: ['V60', 'AeroPress', 'syphon', 'cold brew', 'nitro'], note: { hu: 'Vasárnap zárva.', en: 'Closed on Sundays.', ru: 'По воскресеньям закрыто.' } },
  { ...base, slug: 'fekete', name: 'Fekete', district: 'V', address: 'Múzeum krt. 5', lat: 47.49349, lng: 19.05995, sources: [HU], beans: same('Casino Mocca'), brew: ['Chemex', 'Kalita', 'AeroPress', 'batch brew'] },
  { ...base, slug: 'vivinas', name: 'Vivina’s', district: 'V', address: 'Szerb u. 17-19', lat: 47.48995, lng: 19.05846, sources: [HU], beans: own, ownRoast: true, brew: [], terrace: true, note: { hu: 'A kolumbiai kávét maguk importálják.', en: 'They import their Colombian coffee themselves.', ru: 'Сами привозят колумбийский кофе.' } },
  { ...base, slug: 'madal', name: 'Madal Cafe', district: 'V', address: 'Ferenciek tere 3', lat: 47.49246, lng: 19.05587, sources: [HU, BA], beans: same('Beyond Within'), brew: ['espresso', 'pour-over', 'AeroPress', 'batch brew', 'cold brew'], note: { hu: 'Több helyen is van a városban.', en: 'There are several branches in the city.', ru: 'В городе несколько кофеен сети.' } },
  { ...base, slug: 'coffeetuned', name: 'COFFEETUNED', district: 'VI', address: 'Jókai u. 24', lat: 47.50764, lng: 19.0585, sources: [EX], beans: same('Awaken'), brew: ['V60', 'espresso', 'batch brew', 'cold brew'], laptop: { hu: 'lehet', en: 'yes', ru: 'можно' }, dogs: true },
  { ...base, slug: 'kern', name: 'Kern Collective', district: 'VI', address: 'Király u. 34', lat: 47.50013, lng: 19.05992, sources: [EX], beans: null, brew: [] },
  { ...base, slug: 'blue-bird', name: 'Blue Bird Roastery', district: 'VII', address: 'Rumbach Sebestyén u. 12', lat: 47.49757, lng: 19.05841, sources: [HU], beans: own, ownRoast: true, brew: [], note: { hu: 'Pörkölési workshopokat is tartanak.', en: 'They also run roasting workshops.', ru: 'Проводят мастер-классы по обжарке.' } },
  { ...base, slug: 'mtrm', name: 'MTRM roast', district: 'VIII', address: 'József u. 46', lat: 47.49205, lng: 19.07751, sources: [EX, BA], beans: own, ownRoast: true, brew: ['espresso', 'batch brew', 'cold brew'], wifi: true },
  { ...base, slug: 'serene', name: 'SERENE', district: 'VIII', address: 'József krt. 14', lat: 47.49515, lng: 19.07126, sources: [EX], beans: null, brew: [] },
  { ...base, slug: 'kelet', name: 'Kelet', district: 'XI', address: 'Bartók Béla út 29', lat: 47.47972, lng: 19.05091, sources: [HU, BE], beans: same('Casino Mocca'), brew: ['Kalita', 'filter'], wifi: true, terrace: true },
  { ...base, slug: 'goosebumps', name: 'Goosebumps', district: 'II', address: 'Fekete Sas u. 3/b', lat: 47.51273, lng: 19.03672, sources: [HU, EX], beans: own, ownRoast: true, brew: ['filter'], note: { hu: 'Vegán kávézó.', en: 'A vegan café.', ru: 'Веганская кофейня.' } },
  { ...base, slug: 'banyai', name: 'Bányai By Beans', district: 'II', address: 'Fény u. 9', lat: 47.50908, lng: 19.02474, sources: [EX], beans: null, brew: ['espresso'] },
  { ...base, slug: 'bruberi', name: 'Bruberi', district: 'II', address: 'Pentelei Molnár u. 17', lat: 47.52161, lng: 19.02125, sources: [EX], beans: null, brew: ['filter'], wifi: true },
];
