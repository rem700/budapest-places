import type { Lang } from './langs';

/** Texts of the topic pages. Kept apart from the dictionaries: only these pages need them. */
type TopicText = { h1: string; lead: string };
export const topicTexts = {
  arcades: {
    hu: {
      h1: 'Játéktermek és flipperek Budapesten',
      lead: 'Flipper, retró konzolok, léghoki és élő árkádjátékok: hol lehet játszani, és mennyibe kerül.',
    },
    en: {
      h1: 'Arcades and pinball in Budapest',
      lead: 'Pinball, retro consoles, air hockey and live arcade games: where to play and what it costs.',
    },
    de: {
      h1: 'Arcades und Flipper in Budapest',
      lead: 'Flipper, Retrokonsolen, Airhockey und Live-Arcade-Spiele: wo man spielen kann und was es kostet.',
    },
    ru: {
      h1: 'Игровые автоматы и пинбол в Будапеште',
      lead: 'Пинбол, ретроконсоли, аэрохоккей и живые аркады: где поиграть и сколько это стоит.',
    },
  },
  'rage-rooms': {
    hu: {
      h1: 'Dühöngő szobák Budapesten',
      lead: 'Hol lehet edényeket és gépeket törni, mennyibe kerülnek a csomagok, és kell-e foglalni.',
    },
    en: {
      h1: 'Rage rooms in Budapest',
      lead: 'Where to smash crockery and electronics, what the packages cost and whether you need to book.',
    },
    de: {
      h1: 'Wuträume in Budapest',
      lead: 'Wo man Geschirr und Elektrogeräte zerschlagen darf, was die Pakete kosten und ob man buchen muss.',
    },
    ru: {
      h1: 'Рейдж-румы в Будапеште',
      lead: 'Где можно бить посуду и технику, сколько стоят пакеты и нужно ли записываться.',
    },
  },
  archery: {
    hu: {
      h1: 'Íjászat Budapesten',
      lead: 'Fedett és szabadtéri lőterek, bevezető órák kezdőknek, bérelhető felszerelés és árak.',
    },
    en: {
      h1: 'Archery in Budapest',
      lead: 'Indoor and outdoor ranges, introductory classes for beginners, equipment hire and prices.',
    },
    de: {
      h1: 'Bogenschießen in Budapest',
      lead: 'Hallen und Außenplätze, Einführungskurse für Anfänger, Leihausrüstung und Preise.',
    },
    ru: {
      h1: 'Стрельба из лука в Будапеште',
      lead: 'Крытые и открытые стрельбища, занятия для новичков, прокат снаряжения и цены.',
    },
  },
  'axe-throwing': {
    hu: { h1: 'Baltadobálás Budapesten', lead: 'Hol lehet baltát dobálni, mennyibe kerül, és hány éves kortól.' },
    en: { h1: 'Axe throwing in Budapest', lead: 'Where to throw axes, what it costs and from what age.' },
    de: { h1: 'Axtwerfen in Budapest', lead: 'Wo man Äxte werfen kann, was es kostet und ab welchem Alter.' },
    ru: { h1: 'Метание топоров в Будапеште', lead: 'Где метать топоры, сколько это стоит и с какого возраста.' },
  },
  'knife-throwing': {
    hu: { h1: 'Késdobálás Budapesten', lead: 'Hol lehet oktatóval kést dobálni, és mennyibe kerül.' },
    en: { h1: 'Knife throwing in Budapest', lead: 'Where to throw knives with an instructor and what it costs.' },
    de: { h1: 'Messerwerfen in Budapest', lead: 'Wo man mit Trainer Messer werfen kann und was es kostet.' },
    ru: { h1: 'Метание ножей в Будапеште', lead: 'Где метать ножи с инструктором и сколько это стоит.' },
  },
  darts: {
    hu: {
      h1: 'Dartsozás Budapesten',
      lead: 'Dartsbárok és klubok: hagyományos és elektromos táblák, árak és nyitvatartás.',
    },
    en: {
      h1: 'Where to play darts in Budapest',
      lead: 'Darts bars and clubs with steel-tip and electronic boards, prices and opening hours.',
    },
    de: {
      h1: 'Darts spielen in Budapest',
      lead: 'Dartsbars und Clubs mit Steeldart-Scheiben und Automaten, Preise und Öffnungszeiten.',
    },
    ru: {
      h1: 'Где поиграть в дартс в Будапеште',
      lead: 'Дартс-бары и клубы с классическими и электронными мишенями, цены и часы работы.',
    },
  },
  'daylight-photo-studios': {
    hu: {
      h1: 'Természetes fényű fotóstúdiók Budapesten',
      lead: 'Bérelhető stúdiók ablakokkal, bruttó óradíjjal és a minimális foglalással.',
    },
    en: {
      h1: 'Daylight photo studios in Budapest',
      lead: 'Studios for hire with windows, with the price per hour including VAT and the minimum booking.',
    },
    de: {
      h1: 'Tageslichtstudios in Budapest',
      lead: 'Mietstudios mit Fenstern, mit Stundenpreis inklusive MwSt. und Mindestdauer.',
    },
    ru: {
      h1: 'Фотостудии с дневным светом в Будапеште',
      lead: 'Студии в аренду с окнами: цена часа с НДС и минимум часов.',
    },
  },
  'pet-friendly-photo-studios': {
    hu: {
      h1: 'Állatbarát fotóstúdiók Budapesten',
      lead: 'Bérelhető stúdiók, ahová kutyával vagy más állattal is mehetsz, árakkal és feltételekkel.',
    },
    en: {
      h1: 'Pet-friendly photo studios in Budapest',
      lead: 'Studios for hire that let you bring a dog or another animal, with prices and conditions.',
    },
    de: {
      h1: 'Fotostudios mit Hund in Budapest',
      lead: 'Mietstudios, in die Sie einen Hund oder ein anderes Tier mitbringen dürfen, mit Preisen und Bedingungen.',
    },
    ru: {
      h1: 'Фотостудии в Будапеште, куда можно с животными',
      lead: 'Студии в аренду, куда пускают с собакой или другим животным: цены и условия.',
    },
  },
  'coffee-roasters': {
    hu: { h1: 'Saját pörkölésű kávézók Budapesten', lead: 'Budapesti kávézók, amelyek maguk pörkölik a kávéjukat.' },
    en: {
      h1: 'Coffee shops that roast their own in Budapest',
      lead: 'Budapest coffee shops that roast the beans they serve.',
    },
    de: { h1: 'Kaffeeröstereien mit Café in Budapest', lead: 'Budapester Cafés, die ihre Bohnen selbst rösten.' },
    ru: { h1: 'Кофейни со своей обжаркой в Будапеште', lead: 'Будапештские кофейни, которые сами обжаривают зерно.' },
  },
  'dog-friendly-coffee': {
    hu: { h1: 'Kutyabarát kávézók Budapesten', lead: 'Specialty kávézók, ahová kutyával is beülhetsz.' },
    en: {
      h1: 'Dog-friendly coffee shops in Budapest',
      lead: 'Specialty coffee shops where you can sit down with a dog.',
    },
    de: {
      h1: 'Hundefreundliche Cafés in Budapest',
      lead: 'Specialty-Coffee-Cafés, in die Sie Ihren Hund mitbringen können.',
    },
    ru: { h1: 'Кофейни Будапешта, куда можно с собакой', lead: 'Спешиал-кофейни, где можно посидеть с собакой.' },
  },
  'laptop-friendly-coffee': {
    hu: {
      h1: 'Kávézók laptopos munkához Budapesten',
      lead: 'Specialty kávézók, ahol le lehet ülni laptoppal, a megkötésekkel együtt.',
    },
    en: {
      h1: 'Coffee shops to work from in Budapest',
      lead: 'Specialty coffee shops where you can sit with a laptop, including any limits they set.',
    },
    de: {
      h1: 'Cafés zum Arbeiten in Budapest',
      lead: 'Specialty-Coffee-Cafés, in denen man mit dem Laptop sitzen kann, samt Einschränkungen.',
    },
    ru: {
      h1: 'Кофейни Будапешта, где можно работать',
      lead: 'Спешиал-кофейни, где можно сидеть с ноутбуком, и какие у них ограничения.',
    },
  },
} as const satisfies Record<string, Record<Lang, TopicText>>;
export type NamedTopic = keyof typeof topicTexts;

/** {d} is the number of the district, {n} the same in digits, {name} its usual name, {a} the Hungarian article. */
export const districtTexts = {
  studios: {
    hu: {
      h1: 'Fotóstúdiók {a} {d}. kerületben',
      lead: 'Bérelhető fotóstúdiók, Budapest {n}. kerület, {name}: bruttó óradíj, minimális foglalás, felszerelés.',
    },
    en: {
      h1: 'Photo studios in District {d}',
      lead: 'Studios for hire in Budapest’s District {n}, {name}: price per hour with VAT, minimum booking and equipment.',
    },
    de: {
      h1: 'Fotostudios im {d}. Bezirk',
      lead: 'Mietstudios im {n}. Bezirk von Budapest, {name}: Stundenpreis mit MwSt., Mindestdauer und Ausstattung.',
    },
    ru: {
      h1: 'Фотостудии в {d} районе',
      lead: 'Студии в аренду, {n} район Будапешта, {name}: цена часа с НДС, минимум часов и оборудование.',
    },
  },
  coffee: {
    hu: {
      h1: 'Specialty kávézók {a} {d}. kerületben',
      lead: 'Kávézók, Budapest {n}. kerület, {name}: kinek a kávéját főzik, milyen módszerrel, és mit érdemes tudni.',
    },
    en: {
      h1: 'Specialty coffee in District {d}',
      lead: 'Coffee shops in Budapest’s District {n}, {name}: whose beans they use, how they brew and what is good to know.',
    },
    de: {
      h1: 'Specialty Coffee im {d}. Bezirk',
      lead: 'Cafés im {n}. Bezirk von Budapest, {name}: wessen Bohnen, welche Zubereitung und was gut zu wissen ist.',
    },
    ru: {
      h1: 'Спешиал-кофейни в {d} районе',
      lead: 'Кофейни, {n} район Будапешта, {name}: чью обжарку варят, каким способом и что стоит знать.',
    },
  },
} as const satisfies Record<string, Record<Lang, TopicText>>;
