<script setup>
import { useSeo } from '../composables/useSeo.js'
import { onMounted } from 'vue'
import { site } from '../data/site.js'
import { goal } from '../lib/analytics.js'

const props = defineProps({ ok: Boolean })
onMounted(() => goal(props.ok ? 'payment_success' : 'payment_fail'))
useSeo({ title: props.ok ? 'Оплата прошла успешно' : 'Оплата не прошла', description: 'Результат оплаты клубной карты.', path: props.ok ? '/payment/success' : '/payment/fail', noindex: true })
</script>

<template>
  <section class="section" style="padding-top:calc(var(--header-h) + 40px)">
    <div class="container">
      <div class="result" :class="{ 'result--ok': ok }">
        <div class="result__icon">{{ ok ? '✓' : '!' }}</div>
        <h1 style="font-size:clamp(2.6rem,7vw,4.6rem)">{{ ok ? 'Спасибо, вы в клубе!' : 'Оплата не прошла' }}</h1>
        <p class="muted" style="margin:20px 0 32px">
          {{ ok ? 'Платёж принят. Чек придёт на указанный email. Менеджер свяжется с вами для оформления карты.' : 'Деньги не списаны. Проверьте данные карты и попробуйте ещё раз — или свяжитесь с нами, поможем оформить карту.' }}
        </p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <router-link class="btn" :to="ok ? '/' : '/cards'">{{ ok ? 'На главную' : 'Попробовать снова' }}</router-link>
          <a class="btn btn--ghost" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
