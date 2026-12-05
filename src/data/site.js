// Единый источник фактов о клубе. Меняйте здесь — обновится везде.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://fitnes-tochka.ru').replace(/\/$/, '')

export const site = {
  name: 'Фитнес Точка',
  legalName: 'ООО «ФИТНЕС НОВОКОСИНО»',
  inn: '7720295953',
  kpp: '772001001',
  tagline: 'Фитнес-клуб в Косино и Новокосино',
  address: {
    street: 'ул. Салтыковская, д. 8',
    short: 'Москва, Салтыковская, 8',
    locality: 'Москва',
    region: 'Москва',
    postalCode: '111673',
    country: 'RU',
  },
  // TODO: уточнить у клуба и заполнить — попадёт в разметку для карт/поиска
  geo: null, // { lat: 55.0000, lng: 37.0000 }
  openingHours: null, // например ['Mo-Fr 07:00-23:00', 'Sa-Su 09:00-21:00']
  phones: {
    reception: { label: '+7 495 542 62 00', href: '+74955426200' },
    sales: { label: '+7 495 120 33 27', href: '+74951203327' },
  },
  email: 'info@fitnes-tochka.ru',
  social: {
    telegram: 'https://t.me/fitnesstochka',
    vk: 'https://vk.com/fitnesstochka',
    whatsapp: 'https://api.whatsapp.com/send?phone=79895730930',
    maps: 'https://yandex.ru/maps/-/CHRHaAiS',
  },
  whatsappPhone: '79895730930',
  stats: [
    { to: 90, suffix: '+', label: 'тренажёров' },
    { to: 2500, suffix: ' м²', label: 'пространства клуба' },
    { to: 30, suffix: '+', label: 'групповых программ' },
  ],
  // Онлайн-оплата: ключи берутся из окружения сборки (см. README)
  payments: {
    cloudPaymentsId: import.meta.env.VITE_CP_PUBLIC_ID || '',
    // Данные для чека 54-ФЗ. Пока null — чек не формируется виджетом.
    // Заполнить по данным бухгалтерии: { taxationSystem: 1, vat: 22 }
    receipt: null,
  },
  // Куда отправлять заявки (JSON POST). Без него заявка уходит в WhatsApp клуба.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
}

export const nav = [
  { to: '/about', label: 'О клубе' },
  { to: '/programs', label: 'Программы' },
  { to: '/kids', label: 'Детям' },
  { to: '/spa', label: 'SPA' },
  { to: '/schedule', label: 'Расписание' },
  { to: '/coaches', label: 'Тренеры' },
  { to: '/cards', label: 'Карты' },
  { to: '/news', label: 'Новости' },
  { to: '/contacts', label: 'Контакты' },
]

import { IMG_M } from './imgm.js'
export const img = (name) => `${import.meta.env.BASE_URL}img/${name}`
/** srcset: на телефоне — лёгкая версия 800 px, на широких экранах — оригинал. */
export const imgSet = (name) => (IMG_M.has(name) ? `${img(name.replace('.webp', '-m.webp'))} 800w, ${img(name)} 1280w` : undefined)
