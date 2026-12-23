// Главные настройки сайта. Менять здесь.
export const site = {
  name: 'hol?', // рабочее название
  url: process.env.SITE_URL || 'https://example.com', // адрес после покупки домена
  contactEmail: '', // пока пусто, раздел «Добавить место» скрыт
  indexing: process.env.ALLOW_INDEXING === 'yes', // до запуска поисковики сайт не видят
};
