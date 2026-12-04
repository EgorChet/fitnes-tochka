<script setup>
import { onMounted } from 'vue'
import { useSeo } from '../composables/useSeo.js'
import { site } from '../data/site.js'
import { goal } from '../lib/analytics.js'

useSeo({ title: 'Заявка принята', description: 'Спасибо! Мы свяжемся с вами в ближайшее время.', path: '/thanks', noindex: true })
// Эта страница — основная цель для рекламы («Страница Спасибо за заявку»)
onMounted(() => goal('thanks_page', { from: new URLSearchParams(location.search).get('from') || '' }))
</script>

<template>
  <section class="section" style="padding-top:calc(var(--header-h) + 40px)">
    <div class="container">
      <div class="result result--ok">
        <div class="result__icon">✓</div>
        <h1 style="font-size:clamp(2.2rem,6vw,3.6rem)">Заявка принята</h1>
        <p class="muted" style="margin:18px 0 28px">
          {{ site.formEndpoint ? 'Спасибо! Менеджер клуба свяжется с вами в ближайшее время.' : 'Если WhatsApp не открылся — отправьте заявку вручную или позвоните нам, мы ответим сразу.' }}
        </p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <router-link class="btn" to="/schedule">Смотреть расписание</router-link>
          <a class="btn btn--ghost" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
          <router-link class="btn btn--ghost" to="/">На главную</router-link>
        </div>
      </div>
    </div>
  </section>
</template>
