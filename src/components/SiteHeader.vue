<script setup>
import SocialIcon from './SocialIcon.vue'
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { nav, site, img } from '../data/site.js'

const solid = ref(false)
const open = ref(false)
const route = useRoute()
const onScroll = () => (solid.value = window.scrollY > 24)
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
watch(() => route.fullPath, () => (open.value = false))
watch(open, (v) => {
  if (typeof document !== 'undefined') { document.body.style.overflow = v ? 'hidden' : ''; document.documentElement.style.overflow = v ? 'hidden' : '' }
})
</script>

<template>
  <header class="site-header" :class="{ 'is-solid': solid, 'is-open': open }">
    <div class="container">
      <router-link class="logo" to="/" aria-label="Фитнес Точка — на главную">
        <img :src="img('logo-white.svg')" alt="Фитнес Точка" width="320" height="37" />
      </router-link>
      <nav class="nav" aria-label="Основное меню">
        <router-link v-for="n in nav" :key="n.to" :to="n.to">{{ n.label }}</router-link>
      </nav>
      <div class="header-actions">
        <a class="header-phone" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
        <router-link class="btn btn--sm" to="/contacts#trial">Пробное занятие</router-link>
        <button class="burger" :aria-expanded="open" aria-label="Меню" @click="open = !open">
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>
  <div class="mobile-menu" :class="{ 'is-open': open }">
    <nav class="mm__links" aria-label="Мобильное меню">
      <router-link v-for="(n, i) in nav" :key="n.to" :to="n.to" :style="{ '--i': i }">{{ n.label }}</router-link>
    </nav>
    <div class="mm__foot" :style="{ '--i': nav.length }">
      <a class="btn" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
      <div class="mm__soc">
        <a :href="site.social.telegram" target="_blank" rel="noopener"><SocialIcon name="telegram" />Telegram</a>
        <a :href="site.social.whatsapp" target="_blank" rel="noopener"><SocialIcon name="whatsapp" />WhatsApp</a>
        <a :href="site.social.vk" target="_blank" rel="noopener"><SocialIcon name="vk" />ВКонтакте</a>
      </div>
      <p>{{ site.address.short }}</p>
    </div>
  </div>
</template>
