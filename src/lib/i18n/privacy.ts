import type { Lang } from './langs';

/** {email} is replaced by the contact address. Update `date` when the text changes. */
export const privacyDate = '2026-12-28';
export const privacyTexts: Record<Lang, { title: string; updated: string; sections: [title: string, text: string][] }> =
  {
    hu: {
      title: 'Adatvédelem',
      updated: 'Frissítve',
      sections: [
        [
          'Ki kezeli az adatokat?',
          'Dmitry Zarutskyi, a budaspots.com üzemeltetője. Kérdés vagy kérés esetén írj ide: {email}.',
        ],
        [
          'Tárhely',
          'Az oldalt a Fornex tárhelyszolgáltató szolgálja ki. A szerver a működéshez és a biztonsághoz naplózhatja a kérések idejét, a megnyitott címet, az IP-címet és a böngésző típusát. Ennek alapja a jogos érdekünk az oldal biztonságos működtetéséhez.',
        ],
        [
          'Google Analytics',
          'Csak akkor kapcsol be, ha a sávban az „Elfogadom” gombra kattintasz. Ekkor a Google Ireland Limited sütiket helyez el (_ga és _ga_ kezdetűek, legfeljebb 2 évre), és azt méri, melyik oldalakat nyitják meg, honnan érkeznek a látogatók, és mire kattintanak. Az adatok az Egyesült Államokba is eljuthatnak. Ha elutasítod, a Google-tól semmi sem töltődik be, és az oldal ugyanúgy működik.',
        ],
        [
          'A döntés módosítása',
          'A hozzájárulást bármikor visszavonhatod az oldal alján lévő „Sütibeállítások” gombbal. Ekkor töröljük a statisztika sütijeit. A választásodat a böngésződ tárolja.',
        ],
        [
          'Térkép',
          'A térképek képeit az OpenStreetMap Foundation szerverei küldik, ezért megkapják az IP-címedet. A tartózkodási helyedet csak akkor kérjük, ha megnyomod a gombot. A böngésződben marad, mi nem kapjuk meg.',
        ],
        [
          'Jogaid',
          'Kérhetsz tájékoztatást, másolatot, helyesbítést, törlést vagy korlátozást, és tiltakozhatsz az adatkezelés ellen. Panaszt a Nemzeti Adatvédelmi és Információszabadság Hatóságnál (naih.hu) tehetsz.',
        ],
      ],
    },
    en: {
      title: 'Privacy',
      updated: 'Updated',
      sections: [
        [
          'Who is responsible',
          'Dmitry Zarutskyi, the operator of budaspots.com. For questions and requests, write to {email}.',
        ],
        [
          'Hosting',
          'The site is served by the hosting company Fornex. To keep it running and secure, the server may log the time of a request, the address opened, the IP address and the browser type. The basis is our legitimate interest in running the site safely.',
        ],
        [
          'Google Analytics',
          'It starts only if you press “Accept” in the banner. Google Ireland Limited then sets cookies (names starting with _ga, for up to 2 years) and measures which pages are opened, where visitors come from and what they click. The data may also reach the United States. If you decline, nothing is loaded from Google and the site works the same.',
        ],
        [
          'Changing your choice',
          'You can withdraw consent at any time with the “Cookie settings” button at the bottom of the page. We then delete the statistics cookies. Your choice is stored in your browser.',
        ],
        [
          'Map',
          'Map images come from the servers of the OpenStreetMap Foundation, which therefore receive your IP address. We ask for your location only when you press the button. It stays in your browser and never reaches us.',
        ],
        [
          'Your rights',
          'You can ask for information, a copy, correction, deletion or restriction, and you can object to processing. You can complain to the Hungarian data protection authority (naih.hu) or to the one in your country.',
        ],
      ],
    },
    de: {
      title: 'Datenschutz',
      updated: 'Aktualisiert',
      sections: [
        [
          'Wer ist verantwortlich?',
          'Dmitry Zarutskyi, Betreiber von budaspots.com. Fragen und Anträge richten Sie bitte an {email}.',
        ],
        [
          'Hosting',
          'Die Website läuft beim Hostinganbieter Fornex. Für Betrieb und Sicherheit kann der Server die Zeit der Anfrage, die aufgerufene Adresse, die IP-Adresse und den Browsertyp protokollieren. Grundlage ist unser berechtigtes Interesse an einem sicheren Betrieb.',
        ],
        [
          'Google Analytics',
          'Es startet nur, wenn Sie im Banner auf „Akzeptieren“ klicken. Dann setzt Google Ireland Limited Cookies (Namen beginnen mit _ga, bis zu 2 Jahre) und misst, welche Seiten geöffnet werden, woher Besucher kommen und worauf sie klicken. Die Daten können auch in die USA gelangen. Wenn Sie ablehnen, wird nichts von Google geladen, und die Website funktioniert genauso.',
        ],
        [
          'Entscheidung ändern',
          'Sie können die Einwilligung jederzeit über „Cookie-Einstellungen“ am Ende der Seite widerrufen. Dann löschen wir die Statistik-Cookies. Ihre Wahl wird in Ihrem Browser gespeichert.',
        ],
        [
          'Karte',
          'Die Kartenbilder kommen von Servern der OpenStreetMap Foundation, die dadurch Ihre IP-Adresse erhalten. Nach Ihrem Standort fragen wir nur, wenn Sie auf die Schaltfläche klicken. Er bleibt in Ihrem Browser und erreicht uns nicht.',
        ],
        [
          'Ihre Rechte',
          'Sie können Auskunft, eine Kopie, Berichtigung, Löschung oder Einschränkung verlangen und der Verarbeitung widersprechen. Beschweren können Sie sich bei der ungarischen Datenschutzbehörde (naih.hu) oder der Behörde in Ihrem Land.',
        ],
      ],
    },
    ru: {
      title: 'Данные и cookie',
      updated: 'Обновлено',
      sections: [
        [
          'Кто отвечает за данные',
          'Dmitry Zarutskyi, владелец сайта budaspots.com. По вопросам и запросам пишите на {email}.',
        ],
        [
          'Хостинг',
          'Сайт работает у хостинга Fornex. Для работы и безопасности сервер может записывать время запроса, открытый адрес, IP-адрес и тип браузера. Основание: наш законный интерес в безопасной работе сайта.',
        ],
        [
          'Google Analytics',
          'Включается, только если вы нажали «Разрешить» в баннере. Тогда Google Ireland Limited ставит cookie (имена начинаются с _ga, срок до 2 лет) и считает, какие страницы открывают, откуда приходят и на что нажимают. Данные могут попадать и в США. Если отказаться, с серверов Google ничего не загружается, а сайт работает так же.',
        ],
        [
          'Как передумать',
          'Согласие можно отозвать в любой момент кнопкой «Настройки cookie» внизу страницы. Мы удалим cookie статистики. Ваш выбор хранится в вашем браузере.',
        ],
        [
          'Карта',
          'Картинки карты приходят с серверов OpenStreetMap Foundation, поэтому они получают ваш IP-адрес. Местоположение мы спрашиваем, только когда вы нажали кнопку. Оно остаётся в вашем браузере и к нам не попадает.',
        ],
        [
          'Ваши права',
          'Вы можете запросить сведения и копию данных, исправить, удалить или ограничить их, а также возразить против обработки. Пожаловаться можно в венгерский надзорный орган (naih.hu) или в орган вашей страны.',
        ],
      ],
    },
  };
