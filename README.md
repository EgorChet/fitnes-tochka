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
| Связь «программа → занятия в расписании» | `GROUPS` в `src/lib/schedule.js` |
| Тренеры | `src/data/coaches.json` + фото в `public/img/coaches/` |
| Политика и согласие | `src/data/legal.json` |
| Ролик о клубе | `public/video/fitnes-tochka.mp4` (оригинальное качество), обложка — `poster.webp`. Качается только по нажатию |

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

## Запуск: поисковики, нейросети, метрики

Всё подготовлено в коде, счётчики и теги **не подключены** (появятся только после задания переменных ниже).

**Что уже сделано**
- `sitemap.xml`, `robots.txt` (на боевом домене явно разрешены ИИ-краулеры: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Yandex Additional), `llms.txt` (краткое описание для ИИ, шаблон — `scripts/llms.txt`, править при изменении фактов).
- Каждая страница: `canonical`, `hreflang` (где есть EN), Open Graph, JSON-LD (Organization/LocalBusiness, хлебные крошки, товары/списки).
- Источник визита (`utm_*`, `yclid`, реферер: Яндекс/Google/ИИ-сервисы) запоминается на время сессии и **попадает в текст заявки** строкой «Откуда: yandex, реклама, кампания …» (прямой заход не пишем) и в параметры целей, чтобы видеть «Директ / кампания / ключ» по каждой заявке.
- Цели Метрики и клики по контактам — см. «Цели Метрики».

**Переменные репозитория** (Settings → Secrets and variables → Actions → Variables)

| Переменная | Что делает |
|---|---|
| `CUSTOM_DOMAIN` | боевой домен: открывает индексацию, включает `llms.txt` и разрешения для ИИ-ботов |
| `YM_ID` | номер счётчика Яндекс Метрики — подключит счётчик и цели |
| `YANDEX_VERIFICATION` | код из Яндекс Вебмастера (вставится как `<meta name="yandex-verification">`) |
| `GOOGLE_VERIFICATION` | код из Google Search Console |
| `BING_VERIFICATION` | код из Bing Webmaster Tools (понадобится и для части ИИ-поиска) |

**Порядок после переезда на домен**
1. Задать `CUSTOM_DOMAIN`, дождаться деплоя, проверить `/robots.txt`, `/sitemap.xml`, `/llms.txt`.
2. Яндекс Вебмастер: добавить сайт → код в `YANDEX_VERIFICATION` → отправить sitemap, задать регион, проверить «Качество сайта» и «Диагностику». Google Search Console и Bing — то же самое.
3. Создать счётчик Метрики → `YM_ID` → завести цели из таблицы ниже (тип «JavaScript-событие») → включить «Вебвизор» только после баннера cookies и обновления политики.
4. Яндекс Директ: привязать счётчик к кампаниям (включится автометка `yclid`). Шаблон отслеживания ссылок для объявлений:
   `utm_source=yandex&utm_medium=cpc&utm_campaign={campaign_id}&utm_content={ad_id}&utm_term={keyword}`
   Визиты из Директа смотреть в Метрике: «Источники, сводка → Директ» и «Отчёты → Источники → Метки UTM»; конверсии — по цели «Спасибо за заявку».
5. Оценка в поиске и ИИ: Вебмастер → «Поисковые запросы» и «Страницы в поиске»; Search Console → «Эффективность»; ссылки из ИИ-сервисов видны в Метрике как источник «Переходы по ссылкам на сайтах» (подтипы chatgpt.com, perplexity.ai и т.д.).
