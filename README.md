# Фитнес Точка — сайт

Vue 3 + Vite + `vite-ssg` (все страницы пререндерятся в статический HTML — это важно для SEO).
Бэкенда нет: хостится на GitHub Pages.

## Запуск

```bash
npm install
npm run dev        # разработка
npm run build      # сборка в dist/ (+ sitemap.xml, robots.txt, 404.html)
npm run preview    # посмотреть собранный сайт
```

## Где что менять

| Что | Файл |
|---|---|
| Телефоны, адрес, реквизиты, соцсети, цифры «90+ тренажёров» | `src/data/site.js` |
| Цены карт, программы, новости, отзывы, акции | `src/data/content.js` |
| Расписание | `src/data/schedule.json` (поля: day 0–6 (0 = Вс), start, end, title, trainer, hall, age) |
| Тренеры | `src/data/coaches.json` + фото в `public/img/coaches/` |
| Политика и согласие | `src/data/legal.json` |

## Настройки сборки (GitHub → Settings → Secrets and variables → Actions → Variables)

| Variable | Зачем |
|---|---|
| `CUSTOM_DOMAIN` | `fitnes-tochka.ru` — собрать для боевого домена (индексация открыта, добавляется CNAME). Без неё сайт собирается для `github.io/<repo>/` **с закрытой индексацией** |
| `CP_PUBLIC_ID` | Public ID из кабинета CloudPayments. Без него вместо оплаты показывается форма заявки |
| `FORM_ENDPOINT` | URL для приёма заявок (POST JSON). Без него заявка открывает WhatsApp клуба с готовым текстом |

Включить Pages: Settings → Pages → Source: **GitHub Actions**. Деплой — при каждом push в `main`.

## Что нужно доделать

- `site.geo` и `site.openingHours` в `src/data/site.js` — координаты и часы работы (попадут в разметку для карт и поиска). На старом сайте их не было.
- Чек 54-ФЗ: `site.payments.receipt` (система налогообложения и НДС) — уточнить у бухгалтерии.
- Яндекс Метрика: пока не подключена. Всё готово: задайте repo variable `YM_ID` (ID счётчика) — и счётчик загрузится после `load`, переходы SPA пойдут как просмотры. При подключении добавить баннер cookies и обновить политику.

## Цели Метрики (создать в счётчике как «JavaScript-событие»)

| Идентификатор цели | Когда срабатывает |
|---|---|
| `lead_form` | успешная отправка любой формы заявки (параметр `source` — где) |
| `thanks_page` | открыта страница `/thanks/` (аналог прежней «Страница Спасибо за заявку») |
| `phone_click` | клик по любому `tel:` |
| `whatsapp_click`, `telegram_click`, `vk_click`, `email_click`, `maps_click` | клики по соответствующим ссылкам |
| `checkout_start` | нажата «Оплатить» на странице оформления |
| `payment_success`, `payment_fail` | страницы результата оплаты |

Для рекламы в Директе основная цель — `thanks_page` (или `lead_form`).
