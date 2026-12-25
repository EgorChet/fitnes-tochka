<script setup>
import SocialIcon from './SocialIcon.vue'
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { useRoute } from 'vue-router'
import { nav, site, img } from '../data/site.js'

const solid = ref(false)
const open = ref(false)
const route = useRoute()
const burger = ref(null)
const menu = ref(null)
const onScroll = () => (solid.value = window.scrollY > 24)
const onKey = (e) => { if (e.key === 'Escape' && open.value) { open.value = false; burger.value?.focus() } }
// Пока меню открыто, фокус не уходит на страницу под ним
const onFocus = (e) => { if (open.value && !menu.value.contains(e.target) && !e.target.closest('.site-header')) burger.value?.focus() }
let wide
const onWide = () => { if (wide.matches) open.value = false }
onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', onKey)
  document.addEventListener('focusin', onFocus)
  wide = window.matchMedia('(min-width: 1200px)')
  wide.addEventListener('change', onWide)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('focusin', onFocus)
  wide?.removeEventListener('change', onWide)
})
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
        <button ref="burger" type="button" class="burger" :aria-expanded="open" aria-controls="mobile-menu" :aria-label="open ? 'Закрыть меню' : 'Открыть меню'" @click="open = !open">
          <span /><span /><span />
        </button>
      </div>
    </div>
  </header>
  <div id="mobile-menu" ref="menu" class="mobile-menu" :class="{ 'is-open': open }">
    <nav class="mm__links" aria-label="Мобильное меню">
      <router-link v-for="(n, i) in nav" :key="n.to" :to="n.to" :style="{ '--i': i }" @click="open = false">{{ n.label }}</router-link>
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
