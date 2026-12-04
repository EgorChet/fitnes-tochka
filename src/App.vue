<script setup>
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import { site } from './data/site.js'
</script>

<template>
  <a class="visually-hidden" href="#main">Перейти к содержимому</a>
  <SiteHeader />
  <main id="main">
    <router-view />
  </main>
  <SiteFooter />
  <div class="mobile-bar">
    <a class="btn btn--ghost btn--sm" :href="`tel:${site.phones.sales.href}`">Позвонить</a>
    <router-link class="btn btn--sm" to="/contacts#trial">Пробное занятие</router-link>
  </div>
</template>
