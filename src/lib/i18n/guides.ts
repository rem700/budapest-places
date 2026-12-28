import type { Lang } from './langs';
import type { NamedTopic } from './topics';

/**
 * Short answers under the lists, in the words people type into a search engine.
 * Numbers come from the data: {n} places, {min} and {max} price, {withMin} studios with a minimum booking.
 */
export type Answer = [question: string, answer: string];
type Guide = Record<Lang, Answer[]>;

export const guides = {
  studios: {
    hu: [
      [
        'Mennyibe kerül a fotóstúdió bérlés Budapesten?',
        'A listában egy óra {min} és {max} között van. Ha a stúdió nettó árat ír, hozzáadtuk a 27% áfát, így az árak összehasonlíthatók.',
      ],
      [
        'Ki lehet bérelni egy fotóstúdiót egyetlen órára?',
        'Nem mindenhol. {withMin} stúdiónál találtunk minimális foglalást, ezt az ár mellett látod. Az „Akár egy órára” szűrő azokat mutatja, ahol egy óra biztosan elég.',
      ],
      [
        'Mit érdemes megkérdezni foglalás előtt?',
        'Benne vannak-e az árban a lámpák és a papírháttér, beleszámít-e az időbe a be- és kipakolás, és hány fő jöhet felár nélkül.',
      ],
    ],
    en: [
      [
        'How much does it cost to rent a photo studio in Budapest?',
        'An hour costs from {min} to {max} in this list. Where a studio quotes a price without VAT, we added the 27%, so the prices can be compared.',
      ],
      [
        'Can I rent a photography studio for just one hour?',
        'Not everywhere. We found a minimum booking at {withMin} studios, and it is shown next to the price. The “One hour is enough” filter shows the ones that confirm a single hour.',
      ],
      [
        'What should I ask before I book?',
        'Whether lights and paper backdrops are included, whether setting up and packing count as rental time, and how many people can come at no extra charge.',
      ],
    ],
    de: [
      [
        'Was kostet es, in Budapest ein Fotostudio zu mieten?',
        'Eine Stunde kostet in dieser Liste zwischen {min} und {max}. Nennt ein Studio den Preis ohne MwSt., haben wir die 27 % addiert. So lassen sich die Preise vergleichen.',
      ],
      [
        'Kann man ein Mietstudio für nur eine Stunde buchen?',
        'Nicht überall. Bei {withMin} Studios haben wir eine Mindestdauer gefunden, sie steht neben dem Preis. Der Filter „Ab einer Stunde“ zeigt die Studios, bei denen eine Stunde sicher möglich ist.',
      ],
      [
        'Was sollte man vor der Buchung fragen?',
        'Ob Licht und Papierhintergründe im Preis enthalten sind, ob Auf- und Abbau zur Mietzeit zählen und wie viele Personen ohne Aufpreis kommen dürfen.',
      ],
    ],
    ru: [
      [
        'Сколько стоит аренда фотостудии в Будапеште?',
        'Час в этом списке стоит от {min} до {max}. Если студия пишет цену без НДС, мы прибавили 27%, поэтому цены можно сравнивать.',
      ],
      [
        'Можно ли снять фотостудию на один час?',
        'Не везде. Минимум часов мы нашли у студий: {withMin}. Он указан рядом с ценой. Фильтр «От одного часа» покажет студии, где час точно можно.',
      ],
      [
        'Что спросить до бронирования?',
        'Входят ли в цену свет и бумажные фоны, считается ли временем аренды подготовка и уборка, сколько человек можно привести без доплаты.',
      ],
    ],
  },
  coffee: {
    hu: [
      [
        'Mitől specialty egy kávézó?',
        'Magas pontszámú, ismert termőhelyről származó kávéval dolgozik, és figyel a pörkölésre és az elkészítésre. Ezért írjuk ki, kinek a kávéját főzik, és van-e V60, Chemex vagy AeroPress.',
      ],
      [
        'Hol pörkölnek helyben kávét Budapesten?',
        '{roasters} kávézó maga pörköli a kávéját. Külön oldalon is összegyűjtöttük őket.',
      ],
      [
        'Hogyan találom meg a legjobb kávézót a közelemben?',
        'A térképen válaszd ki a megállódat, vagy szűrj kerületre. Pontszámokat nem adunk: a tények alapján te döntesz.',
      ],
    ],
    en: [
      [
        'What makes a coffee shop a specialty coffee shop?',
        'It uses high-scoring beans of known origin and takes care over roasting and brewing. That is why we list whose beans each place uses and whether it offers V60, Chemex or AeroPress.',
      ],
      [
        'Which Budapest coffee shops roast their own beans?',
        '{roasters} of the places listed here do. They also have a page of their own.',
      ],
      [
        'How do I find the best coffee near me in Budapest?',
        'Pick your station on the map or filter by district. We do not give scores: you get the facts and choose for yourself.',
      ],
    ],
    de: [
      [
        'Was unterscheidet Specialty Coffee von normalem Kaffee?',
        'Specialty-Cafés arbeiten mit hoch bewerteten Bohnen bekannter Herkunft und achten auf Röstung und Zubereitung. Deshalb nennen wir die Rösterei und ob es V60, Chemex oder AeroPress gibt.',
      ],
      [
        'Welche Cafés in Budapest rösten selbst?',
        '{roasters} der Cafés in dieser Liste. Sie haben auch eine eigene Seite.',
      ],
      [
        'Wie finde ich guten Kaffee in meiner Nähe?',
        'Wählen Sie Ihre Station auf der Karte oder filtern Sie nach Bezirk. Noten vergeben wir nicht: Sie sehen die Fakten und entscheiden selbst.',
      ],
    ],
    ru: [
      [
        'Чем спешиал-кофейня отличается от обычной?',
        'Спешиал, или спешелти, кофейни берут зерно с высокой оценкой и известным происхождением и следят за обжаркой и завариванием. Поэтому мы пишем, чья обжарка и есть ли V60, Chemex или AeroPress.',
      ],
      [
        'Где в Будапеште обжаривают кофе сами?',
        'Кофеен со своей обжаркой в списке {roasters}. Они собраны и на отдельной странице.',
      ],
      [
        'Как найти лучшую кофейню рядом?',
        'Выберите свою станцию на карте или отфильтруйте список по району. Оценок мы не ставим: даём факты, а выбираете вы.',
      ],
    ],
  },
  fun: {
    hu: [
      [
        'Milyen szokatlan programok vannak Budapesten?',
        'Dühöngő szobában törhetsz-zúzhatsz, dobálhatsz baltát vagy kést, íjászkodhatsz, dartsozhatsz, vagy flipperezhetsz egy retró játékteremben.',
      ],
      [
        'Mit lehet csinálni, ha esik az eső?',
        'A dühöngők, a baltadobálás, a dartsbárok és a játéktermek fedett helyek. Íjászathoz fedett pályát válassz.',
      ],
      ['Kell előre foglalni?', 'Ahol a hely ezt kéri, a kártyáján ott van. Csapattal érdemes mindenhol előre szólni.'],
    ],
    en: [
      [
        'What are some unusual things to do in Budapest?',
        'Break things in a rage room, throw axes or knives, try archery, play darts, or spend an evening on pinball and retro games in an arcade.',
      ],
      [
        'What can you do in Budapest when it rains?',
        'Rage rooms, axe throwing, darts bars and arcades are all indoors. For archery, choose an indoor range.',
      ],
      [
        'Do I need to book in advance?',
        'Where a venue asks for it, its page here says so. With a group it is worth calling ahead anywhere.',
      ],
    ],
    de: [
      [
        'Welche ausgefallenen Aktivitäten gibt es in Budapest?',
        'Im Wutraum Dinge zerschlagen, Äxte oder Messer werfen, Bogenschießen ausprobieren, Darts spielen oder einen Abend lang flippern.',
      ],
      [
        'Was kann man in Budapest bei Regen machen?',
        'Wuträume, Axtwerfen, Dartsbars und Spielhallen sind drinnen. Zum Bogenschießen wählen Sie eine Halle.',
      ],
      [
        'Muss man vorab buchen?',
        'Wo es nötig ist, steht es auf der Seite des Ortes. Mit einer Gruppe, etwa beim JGA, lohnt sich ein Anruf immer.',
      ],
    ],
    ru: [
      [
        'Какие есть необычные развлечения в Будапеште?',
        'Разбить посуду в рейдж-руме, метать топоры и ножи, пострелять из лука, сыграть в дартс или провести вечер за пинболом и ретроиграми.',
      ],
      [
        'Чем заняться в Будапеште в дождь?',
        'Рейдж-румы, метание топоров, дартс-бары и залы игровых автоматов находятся в помещении. Для стрельбы из лука выбирайте крытый тир.',
      ],
      [
        'Нужно ли записываться заранее?',
        'Если место этого требует, это указано на его странице. С компанией лучше позвонить заранее в любом случае.',
      ],
    ],
  },
  arcades: {
    hu: [
      [
        'Milyen játékterem van Budapesten?',
        'Van flippermúzeum, ahol a gépeken játszani is lehet, romkocsma árkádgépekkel, bár retró konzolokkal és csapatoknak való élő árkádjáték.',
      ],
      [
        'Hogyan kell fizetni?',
        'Helyenként más: belépőt veszel, zsetont váltasz vagy óradíjat fizetsz. Az ár mellett mindig ott van, mire vonatkozik.',
      ],
    ],
    en: [
      [
        'What kinds of arcade are there in Budapest?',
        'A pinball museum where you can play the machines, a ruin bar with arcade games, a bar with retro consoles, and live arcade games for teams.',
      ],
      [
        'How do you pay?',
        'It depends on the place: an entrance ticket, tokens or a price per hour. The price here always says what it covers.',
      ],
    ],
    de: [
      [
        'Welche Spielhallen gibt es in Budapest?',
        'Ein Flippermuseum, in dem man an den Automaten spielen darf, eine Ruinenbar mit Arcade-Automaten, eine Bar mit Retrokonsolen und Live-Arcade-Spiele für Teams.',
      ],
      [
        'Wie bezahlt man?',
        'Das ist verschieden: Eintritt, Jetons oder ein Stundenpreis. Beim Preis steht immer, wofür er gilt.',
      ],
    ],
    ru: [
      [
        'Какие залы игровых автоматов есть в Будапеште?',
        'Музей пинбола, где на автоматах можно играть, руин-бар с аркадными автоматами, бар с ретроконсолями и живые аркадные игры для команды.',
      ],
      ['Как там платят?', 'По-разному: за вход, жетонами или за час. Рядом с ценой всегда написано, за что она.'],
    ],
  },
  'rage-rooms': {
    hu: [
      [
        'Mi az a dühöngő szoba?',
        'Olyan helyiség, ahol szabad törni-zúzni: edényeket, üvegeket, régi gépeket. Angolul rage roomnak vagy wrecking roomnak hívják.',
      ],
      [
        'Mennyibe kerül a dühöngő Budapesten?',
        'Csomagokat árulnak, a legolcsóbb {min}. A drágábbakban több a törnivaló. Kérdezd meg, hány főre szól a csomag.',
      ],
    ],
    en: [
      [
        'What is a rage room?',
        'A room where you are allowed to break things: crockery, bottles, old electronics. It is also called a fury room, smash room or wrecking room.',
      ],
      [
        'How much does a rage room cost in Budapest?',
        'They sell packages, and the cheapest is {min}. The more expensive ones give you more to break. Ask how many people a package covers.',
      ],
    ],
    de: [
      [
        'Was ist ein Wutraum?',
        'Ein Raum, in dem man Dinge zerschlagen darf: Geschirr, Flaschen, alte Elektrogeräte. Auf Englisch heißt er Rage Room oder Wrecking Room.',
      ],
      [
        'Was kostet ein Rage Room in Budapest?',
        'Verkauft werden Pakete, das günstigste kostet {min}. In teureren gibt es mehr zu zerschlagen. Fragen Sie, für wie viele Personen ein Paket gilt.',
      ],
    ],
    ru: [
      [
        'Что такое рейдж-рум?',
        'Комната ярости, где разрешено всё крушить: посуду, бутылки, старую технику. По-английски rage room или wrecking room, по-венгерски dühöngő.',
      ],
      [
        'Сколько стоит рейдж-рум в Будапеште?',
        'Продают пакеты, самый дешёвый стоит {min}. В дорогих больше вещей, которые можно разбить. Уточните, на сколько человек пакет.',
      ],
    ],
  },
  archery: {
    hu: [
      [
        'Van íjászat kezdőknek Budapesten?',
        'Igen. A listában szereplő helyeken van oktató vagy bevezető óra, saját íj nem kell hozzá.',
      ],
      [
        'Fedett vagy szabadtéri pálya?',
        'Mindkettő van. A fedett pálya télen és esőben is jó, a szabadtérin nagyobb távra is lőhetsz. Ha ez fontos, foglaláskor kérdezz rá.',
      ],
    ],
    en: [
      [
        'Is there archery for beginners in Budapest?',
        'Yes. The places listed here offer an instructor or an introductory class, and you do not need your own bow.',
      ],
      [
        'Indoor or outdoor range?',
        'There are both. An indoor range works in winter and in the rain, an outdoor one lets you shoot over longer distances. If it matters to you, ask when you book.',
      ],
    ],
    de: [
      [
        'Gibt es Bogenschießen für Anfänger in Budapest?',
        'Ja. Die Orte in dieser Liste bieten Anleitung oder einen Einführungskurs an, einen eigenen Bogen brauchen Sie nicht.',
      ],
      [
        'Halle oder Außenplatz?',
        'Es gibt beides. Die Halle passt auch im Winter und bei Regen, draußen schießt man auf größere Distanzen. Wenn es Ihnen wichtig ist, fragen Sie bei der Buchung nach.',
      ],
    ],
    ru: [
      [
        'Можно ли пострелять из лука новичку?',
        'Да. В местах из этого списка есть инструктор или вводное занятие, свой лук не нужен.',
      ],
      [
        'Крытый тир или открытое стрельбище?',
        'Есть и то и другое. Крытый подходит зимой и в дождь, на открытом можно стрелять на большую дистанцию. Если это важно, уточните при записи.',
      ],
    ],
  },
  darts: {
    hu: [
      [
        'Hol lehet dartsozni Budapesten?',
        'Dartsbárban, klubban, biliárdszalonban és romkocsmában is. A kártyákon ott van, hány tábla van, ha a hely közli.',
      ],
      [
        'Steel vagy soft darts?',
        'A hagyományos (steel) táblába fémhegyű nyíl kell, a gépbe műanyag hegyű (soft), és a gép számolja a pontokat. Van hely, ahol mindkettő van.',
      ],
    ],
    en: [
      [
        'Where can you play darts in Budapest?',
        'In darts bars, clubs, a pool hall and a ruin bar. Where a venue says how many boards it has, we list the number.',
      ],
      [
        'Steel-tip or soft-tip darts?',
        'Classic boards take steel-tip darts. Electronic machines take plastic tips and keep the score for you. Some places have both.',
      ],
    ],
    de: [
      [
        'Wo kann man in Budapest Darts spielen?',
        'In Dartsbars und Clubs, in einem Billardsalon und in einer Ruinenbar. Nennt ein Ort die Zahl der Scheiben, steht sie in der Beschreibung.',
      ],
      [
        'Steeldart oder E-Darts?',
        'Für klassische Scheiben braucht man Pfeile mit Metallspitze. Automaten nehmen Kunststoffspitzen und zählen die Punkte selbst. Manche Orte haben beides.',
      ],
    ],
    ru: [
      [
        'Где в Будапеште играют в дартс?',
        'В дартс-барах и клубах, в бильярдном зале и в руин-баре. Если место сообщает, сколько у него мишеней, число есть в описании.',
      ],
      [
        'Классический или электронный дартс?',
        'Для классической мишени нужны дротики с металлическим наконечником. Автомат принимает пластиковые и сам считает очки. Кое-где есть оба вида.',
      ],
    ],
  },
  'daylight-photo-studios': {
    hu: [
      [
        'Mikor jobb a természetes fényű stúdió?',
        'Portréhoz, családi, kismama- és termékfotóhoz, ha lágy fényt szeretnél. Télen korán sötétedik, ezért délelőttre vagy kora délutánra foglalj.',
      ],
      ['Mennyibe kerül egy óra?', 'Ezekben a stúdiókban {min} és {max} között.'],
    ],
    en: [
      [
        'When is a natural light studio the better choice?',
        'For portraits, family and maternity shoots or products, when you want soft light. It gets dark early in winter, so book the morning or early afternoon.',
      ],
      ['How much is an hour?', 'From {min} to {max} at the studios on this page.'],
    ],
    de: [
      [
        'Wann lohnt sich ein Studio mit Tageslicht?',
        'Für Porträts, Familien-, Babybauch- und Produktfotos, wenn Sie weiches Licht möchten. Im Winter wird es früh dunkel, buchen Sie dann vormittags oder am frühen Nachmittag.',
      ],
      ['Was kostet eine Stunde?', 'In den Studios auf dieser Seite zwischen {min} und {max}.'],
    ],
    ru: [
      [
        'Когда лучше студия с естественным светом?',
        'Для портретов, семейных съёмок, беременности и предметов, если нужен мягкий свет. Зимой рано темнеет, поэтому бронируйте утро или начало дня.',
      ],
      ['Сколько стоит час?', 'В студиях на этой странице от {min} до {max}.'],
    ],
  },
  'pet-friendly-photo-studios': {
    hu: [
      [
        'Hová vihetem a kutyámat fotózásra?',
        'Az itt felsorolt stúdiók beengedik az állatokat. Foglaláskor írd meg, milyen állattal jössz, és mekkora.',
      ],
      [
        'Mit érdemes tisztázni?',
        'Van-e takarítási díj, rámehet-e az állat a papírháttérre, és lesz-e ott másik állat is.',
      ],
    ],
    en: [
      [
        'Where can I have photos taken with my dog?',
        'The studios listed here let animals in. When you book, say what animal you are bringing and how big it is.',
      ],
      [
        'What should I check first?',
        'Whether there is a cleaning fee, whether the animal may stand on the paper backdrop, and whether other animals will be around.',
      ],
    ],
    de: [
      [
        'Wo kann man Fotos mit Hund machen?',
        'Die Studios in dieser Liste lassen Tiere hinein. Sagen Sie bei der Buchung, welches Tier Sie mitbringen und wie groß es ist.',
      ],
      [
        'Was sollte man vorher klären?',
        'Ob eine Reinigungsgebühr anfällt, ob das Tier auf den Papierhintergrund darf und ob andere Tiere da sind.',
      ],
    ],
    ru: [
      [
        'Где устроить фотосессию с собакой?',
        'Студии из этого списка пускают с животными. При бронировании скажите, кого приведёте и какого он размера.',
      ],
      [
        'Что уточнить заранее?',
        'Есть ли плата за уборку, можно ли животному на бумажный фон и будут ли рядом другие животные.',
      ],
    ],
  },
  'coffee-roasters': {
    hu: [
      [
        'Miben más egy saját pörkölésű kávézó?',
        'A pörkölést is ők végzik, így ők döntik el, milyen kávé kerül a csészébe, és milyen legyen a karaktere.',
      ],
      [
        'Lehet ott szemes kávét venni?',
        'A pörkölőknél ez megszokott. Mondd meg, mivel főzöl otthon, és kérj hozzá ajánlást.',
      ],
    ],
    en: [
      [
        'What is different about a coffee roaster with a café?',
        'They roast as well as brew, so they decide which beans end up in your cup and how those beans taste.',
      ],
      [
        'Can I buy beans to take home?',
        'It is common at roasters. Say how you brew at home and ask what they would suggest.',
      ],
    ],
    de: [
      [
        'Was ist an einer Kaffeerösterei mit Café anders?',
        'Hier wird selbst geröstet. Das Café entscheidet also, welche Bohnen in die Tasse kommen und wie sie schmecken.',
      ],
      [
        'Kann man dort Bohnen kaufen?',
        'Bei Röstereien ist das üblich. Sagen Sie, wie Sie zu Hause Kaffee machen, und fragen Sie nach einer Empfehlung.',
      ],
    ],
    ru: [
      [
        'Чем отличается кофейня со своей обжаркой?',
        'Там не только варят, но и жарят зерно, поэтому сами решают, какой кофе окажется в чашке и каким он будет на вкус.',
      ],
      [
        'Можно ли купить там зерно?',
        'У обжарщиков это обычное дело. Скажите, чем варите кофе дома, и попросите совет.',
      ],
    ],
  },
  'dog-friendly-coffee': {
    hu: [
      [
        'Beülhetek kutyával egy budapesti kávézóba?',
        'Az itt felsoroltakba igen. Csúcsidőben szűk lehet a hely, nagy kutyával inkább hétköznap délelőtt menj.',
      ],
      ['És ha egy kávézó nincs a listán?', 'Akkor nem találtunk róla biztos adatot. Hívd fel, mielőtt elindulsz.'],
    ],
    en: [
      [
        'Can I take my dog to a café in Budapest?',
        'To the ones listed here, yes. It can be cramped at busy times, so with a large dog a weekday morning is easier.',
      ],
      [
        'What if a coffee shop is not listed?',
        'Then we found nothing reliable about dogs there. Call before you set off.',
      ],
    ],
    de: [
      [
        'Darf der Hund in Budapest mit ins Café?',
        'In die Cafés dieser Liste ja. Zu Stoßzeiten kann es eng werden, mit einem großen Hund kommen Sie besser an einem Vormittag unter der Woche.',
      ],
      [
        'Und wenn ein Café nicht in der Liste steht?',
        'Dann haben wir dazu keine sichere Angabe gefunden. Rufen Sie an, bevor Sie losgehen.',
      ],
    ],
    ru: [
      [
        'Можно ли в кафе Будапешта с собакой?',
        'В кофейни из этого списка можно. В часы пик бывает тесно, поэтому с большой собакой удобнее прийти утром в будни.',
      ],
      [
        'А если кофейни нет в списке?',
        'Значит, надёжных сведений о собаках мы не нашли. Позвоните туда, прежде чем идти.',
      ],
    ],
  },
  'laptop-friendly-coffee': {
    hu: [
      [
        'Melyik budapesti kávézóban lehet laptoppal dolgozni?',
        'Azokban, amelyek itt szerepelnek. Ha a hely korlátozza, például csak bizonyos asztaloknál lehet, azt is kiírjuk.',
      ],
      [
        'Mikor a legnyugodtabb?',
        'Általában hétköznap délelőtt. Csúcsidőben ne foglalj el nagy asztalt, és rendelj újra, ha sokáig maradsz.',
      ],
    ],
    en: [
      [
        'Which cafés in Budapest are good for working on a laptop?',
        'The ones on this page. If a place sets limits, such as laptops only at some tables, we say so.',
      ],
      [
        'When is it quietest?',
        'Usually on weekday mornings. At busy times leave the big tables free, and order again if you stay long.',
      ],
    ],
    de: [
      [
        'In welchen Cafés in Budapest kann man am Laptop arbeiten?',
        'In denen auf dieser Seite. Gibt es Einschränkungen, etwa nur an bestimmten Tischen, schreiben wir sie dazu.',
      ],
      [
        'Wann ist es am ruhigsten?',
        'Meist vormittags unter der Woche. Lassen Sie zu Stoßzeiten die großen Tische frei und bestellen Sie nach, wenn Sie länger bleiben.',
      ],
    ],
    ru: [
      [
        'В каких кофейнях Будапешта можно работать с ноутбуком?',
        'В тех, что на этой странице. Если есть ограничения, например только за некоторыми столами, мы это пишем.',
      ],
      [
        'Когда там спокойнее всего?',
        'Обычно утром в будни. В часы пик не занимайте большой стол и закажите ещё что-нибудь, если сидите долго.',
      ],
    ],
  },
} as const satisfies Partial<Record<NamedTopic, Guide>> & Record<'studios' | 'coffee' | 'fun', Guide>;
export type GuideKey = keyof typeof guides;
