<script setup>
import { useSeo } from '../composables/useSeo.js'
import { SITE_URL, site, img, imgSet } from '../data/site.js'
import { cards } from '../data/content.js'
import { num, rub } from '../lib/format.js'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'

// Без подключённого платежа карту оформляет менеджер по заявке — онлайн-оплату не обещаем
const online = !!site.payments.cloudPaymentsId
const price = (id) => cards.find((c) => c.id === id).price

useSeo({
  title: 'Клубные карты и абонементы',
  description: `Годовые клубные карты «Фитнес Точки» в Косино и Новокосино: «Безлимит 365» — ${rub(price('bezlimit-365'))}, «Льготная» — ${rub(price('lgotnaya'))}. Безлимитное посещение, заморозка на 30 дней, ${online ? 'онлайн-оплата и ' : ''}рассрочка.`,
  path: '/cards',
  crumbs: [{ name: 'Карты', path: '/cards' }],
  ld: cards.map((c) => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Клубная карта «${c.title}»`,
    description: c.text,
    image: `${SITE_URL}/img/card-red.webp`,
    brand: { '@type': 'Brand', name: site.name },
    offers: { '@type': 'Offer', price: c.price, priceCurrency: 'RUB', availability: 'https://schema.org/InStock', url: `${SITE_URL}/cards/` },
  })),
})
</script>

<template>
  <PageHero image="gym-machines.webp" eyebrow="Клубные карты" lead="Годовые абонементы с безлимитным посещением в часы работы клуба. Стоимость коротких карт уточняйте в отделе продаж." :crumbs="[{ name: 'Карты', path: '/cards' }]">
    <template #title>Выберите <em>карту</em></template>
  </PageHero>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="price-grid">
        <article v-for="(c, i) in cards" :key="c.id" v-reveal="i * 90" class="price" :class="{ 'price--featured': c.featured }">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
            <h2 style="font-size:2.2rem">{{ c.title }}</h2><span class="chip">{{ c.badge }}</span>
          </div>
          <div class="price__amount">{{ num(c.price) }}<small>₽&nbsp;/&nbsp;год</small></div>
          <p>{{ c.text }}</p>
          <router-link class="btn" :to="{ path: '/checkout', query: { card: c.id } }">{{ online ? 'Купить онлайн' : 'Оформить карту' }}</router-link>
        </article>
      </div>
      <div class="split" style="margin-top:56px">
        <ul class="checks">
          <li>Безлимитное посещение в часы работы клуба</li>
          <li>Заморозка карты на 30 дней</li>
          <li v-if="online">Оплата банковской картой онлайн</li>
          <li>Беспроцентная рассрочка и помесячная оплата — уточняйте у менеджера</li>
        </ul>
        <div v-reveal class="split__media" style="aspect-ratio:16/10"><img :src="img('card-gold.webp')" :srcset="imgSet('card-gold.webp')" sizes="(max-width: 720px) 92vw, 560px" alt="Клубная карта «Фитнес Точка»" loading="lazy" width="900" height="560" /></div>
      </div>
      <p class="muted" style="margin-top:32px">Другие тарифы и короткие карты — у менеджера: <a :href="`tel:${site.phones.sales.href}`" class="link-arrow">{{ site.phones.sales.label }}</a></p>
    </div>
  </section>
  <CtaBand />
</template>
