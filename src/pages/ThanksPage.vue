<script setup>
import { onMounted, ref } from 'vue'
import { useSeo } from '../composables/useSeo.js'
import { site } from '../data/site.js'
import { goal } from '../lib/analytics.js'
import { lastLead, copyText } from '../lib/lead.js'

// Без сервера заявку отправляет сам посетитель в WhatsApp — честно говорим об этом.
const online = !!site.formEndpoint
const title = online ? 'Заявка принята' : 'Остался один шаг'
const copied = ref('')
async function copy() {
  copied.value = (await copyText(lastLead.value.text)) ? 'ok' : 'fail'
}

useSeo({ title, description: online ? 'Спасибо! Мы свяжемся с вами в ближайшее время.' : 'Отправьте подготовленное сообщение в WhatsApp клуба или позвоните нам.', path: '/thanks', noindex: true })
// Эта страница — основная цель для рекламы («Страница Спасибо за заявку»)
onMounted(() => goal('thanks_page', { from: new URLSearchParams(location.search).get('from') || '' }))
</script>

<template>
  <section class="section" style="padding-top:calc(var(--header-h) + 40px)">
    <div class="container">
      <div class="result result--ok">
        <div class="result__icon">{{ online ? '✓' : '→' }}</div>
        <h1 style="font-size:clamp(2.2rem,6vw,3.6rem)">{{ online || lastLead ? title : 'Свяжитесь с нами' }}</h1>
        <p class="muted" style="margin:18px 0 28px">
          {{ online ? 'Спасибо! Менеджер клуба свяжется с вами в ближайшее время.' : !lastLead ? 'Напишите в WhatsApp клуба или позвоните — поможем записаться и выбрать карту.' : 'Мы подготовили сообщение с вашей заявкой — отправьте его в WhatsApp клуба. Если WhatsApp не открылся, откройте его кнопкой ниже или позвоните.' }}
        </p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <template v-if="!online && lastLead">
            <a class="btn" :href="lastLead.href" target="_blank" rel="noopener">Открыть WhatsApp</a>
            <button class="btn btn--ghost" type="button" @click="copy">{{ copied === 'ok' ? 'Скопировано' : 'Скопировать текст' }}</button>
          </template>
          <a v-else-if="!online" class="btn" :href="site.social.whatsapp" target="_blank" rel="noopener">Написать в WhatsApp</a>
          <router-link class="btn" :class="{ 'btn--ghost': !online }" to="/schedule">Смотреть расписание</router-link>
          <a class="btn btn--ghost" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
          <router-link class="btn btn--ghost" to="/">На главную</router-link>
        </div>
        <p role="status" class="muted">{{ copied === 'fail' ? 'Не удалось скопировать автоматически — позвоните нам.' : '' }}</p>
      </div>
    </div>
  </section>
</template>
