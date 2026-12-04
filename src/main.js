import { ViteSSG } from 'vite-ssg'
import { initAnalytics } from './lib/analytics.js'
import App from './App.vue'
import './styles/main.css'

const routes = [
  { path: '/', component: () => import('./pages/HomePage.vue') },
  { path: '/about', component: () => import('./pages/AboutPage.vue') },
  { path: '/programs', component: () => import('./pages/ProgramsPage.vue') },
  { path: '/kids', component: () => import('./pages/KidsPage.vue') },
  { path: '/spa', component: () => import('./pages/SpaPage.vue') },
  { path: '/schedule', component: () => import('./pages/SchedulePage.vue') },
  { path: '/coaches', component: () => import('./pages/CoachesPage.vue') },
  { path: '/coaches/:slug', component: () => import('./pages/CoachPage.vue') },
  { path: '/cards', component: () => import('./pages/CardsPage.vue') },
  { path: '/checkout', component: () => import('./pages/CheckoutPage.vue') },
  { path: '/thanks', component: () => import('./pages/ThanksPage.vue') },
  { path: '/payment/success', component: () => import('./pages/PaymentResultPage.vue'), props: { ok: true } },
  { path: '/payment/fail', component: () => import('./pages/PaymentResultPage.vue'), props: { ok: false } },
  { path: '/news', component: () => import('./pages/NewsPage.vue') },
  { path: '/news/:slug', component: () => import('./pages/NewsPostPage.vue') },
  { path: '/contacts', component: () => import('./pages/ContactsPage.vue') },
  { path: '/privacy', component: () => import('./pages/LegalPage.vue'), props: { doc: 'privacy' } },
  { path: '/consent', component: () => import('./pages/LegalPage.vue'), props: { doc: 'consent' } },
  { path: '/:pathMatch(.*)*', component: () => import('./pages/NotFoundPage.vue') },
]

// Плавное появление блоков при прокрутке. Без JS и в пререндере всё видно сразу.
const reveal = {
  mounted(el, binding) {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    if (r.top < window.innerHeight * 0.92) return
    el.classList.add('reveal-pending')
    if (binding.value) el.style.setProperty('--reveal-delay', `${binding.value}ms`)
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add('is-in')
          io.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    io.observe(el)
  },
  getSSRProps: () => ({}),
}

export const createApp = ViteSSG(
  App,
  {
    routes,
    base: import.meta.env.BASE_URL,
    scrollBehavior(to, from, saved) {
      if (saved) return saved
      if (to.hash) return { el: to.hash, top: 90, behavior: 'smooth' }
      return { top: 0 }
    },
  },
  ({ app, router, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) initAnalytics(router)
    if (isClient) {
      const el = document.getElementById('loader')
      if (el) {
        const bar = el
        const num = el.querySelector('.ln b')
        const t0 = performance.now()
        const MIN = 1300
        const tick = (t) => {
          const p = Math.min((t - t0) / MIN, 1)
          const v = 1 - Math.pow(1 - p, 2.2)
          bar.style.setProperty('--p', v)
          num.textContent = Math.round(v * 100)
          if (p >= 1) {
            el.classList.add('done')
            setTimeout(() => el.remove(), 1500)
          } else requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
        setTimeout(() => el.classList.add('done'), 6000)
      }
    }
  },
)
