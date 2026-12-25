<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import oswaldCyr from '@fontsource-variable/oswald/files/oswald-cyrillic-wght-normal.woff2?url'
import oswaldLat from '@fontsource-variable/oswald/files/oswald-latin-wght-normal.woff2?url'
import interCyr from '@fontsource-variable/inter/files/inter-cyrillic-wght-normal.woff2?url'
import interLat from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import AppUpdateBanner from './components/AppUpdateBanner.vue'
import { site } from './data/site.js'
import { samePath } from './lib/scroll.js'

// Шрифты грузим заранее — меньше «прыжков» текста при загрузке
useHead({ link: [oswaldCyr, oswaldLat, interCyr, interLat].map((href) => ({ rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: 'anonymous' })) })

const bar = ref(null)
const route = useRoute()

// Плавающая плашка «Позвонить / Пробное занятие» показывается только если
// на экране нет другой записи на пробное (кнопка, форма, баннер) — чтобы не дублировать.
const barHidden = ref(false)
const TRIAL_SEL = 'main a[href*="#trial"], main .lead, main .cta-band, .site-footer'
// Там, где посетитель уже оформляет или отправил заявку, плашка только мешает
const noBar = computed(() => /^\/(thanks|checkout|payment)(\/|$)/.test(route.path))
let io = null
const visible = new Set()
const watchTrial = () => {
  io?.disconnect()
  visible.clear()
  barHidden.value = false
  if (typeof IntersectionObserver === 'undefined') return
  io = new IntersectionObserver((entries) => {
    for (const e of entries) e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)
    barHidden.value = visible.size > 0
  })
  document.querySelectorAll(TRIAL_SEL).forEach((el) => io.observe(el))
}
watch(() => route.path + route.hash, () => nextTick(() => setTimeout(watchTrial, 350)))
const skip = () => { const m = document.getElementById('main'); m.focus({ preventScroll: true }); m.scrollIntoView() }
let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const y = window.scrollY
    document.documentElement.style.setProperty('--scroll', y)
    const max = document.documentElement.scrollHeight - window.innerHeight
    if (bar.value) bar.value.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`
  })
}
const SEL = '.card, .tile, .coach, .price'
const move = (e) => {
  const el = e.target.closest?.(SEL)
  if (!el) return
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${((px - 0.5) * 7).toFixed(2)}deg`)
  el.style.setProperty('--ry', `${((0.5 - py) * 7).toFixed(2)}deg`)
  el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
  el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
}
const leave = (e) => {
  const el = e.target.closest?.(SEL)
  if (!el || el.contains(e.relatedTarget)) return
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}
let fine = false
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  setTimeout(watchTrial, 350)
  fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (fine) {
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerout', leave, { passive: true })
  }
})
onBeforeUnmount(() => {
  io?.disconnect()
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('pointermove', move)
  document.removeEventListener('pointerout', leave)
})
</script>

<template>
  <div ref="bar" class="progress" aria-hidden="true" />
  <a class="skip" href="#main" @click.prevent="skip">Перейти к содержимому</a>
  <SiteHeader />
  <main id="main" tabindex="-1">
    <!-- key: у каждой страницы свой заголовок, canonical и язык, поэтому при смене адреса страница создаётся заново -->
    <router-view v-slot="{ Component, route: r }"><component :is="Component" :key="samePath(r.path)" /></router-view>
  </main>
  <SiteFooter />
  <AppUpdateBanner />
  <div v-if="!noBar" class="mobile-bar" :class="{ 'is-hidden': barHidden }" :inert="barHidden">
    <a class="btn btn--ghost btn--sm" :href="`tel:${site.phones.sales.href}`">Позвонить</a>
    <router-link class="btn btn--sm" to="/contacts#trial">Пробное занятие</router-link>
  </div>
</template>
