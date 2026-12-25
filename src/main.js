import { nextTick } from 'vue'
import { ViteSSG } from 'vite-ssg'
import { initAnalytics } from './lib/analytics.js'
import { scrollBehavior, samePath } from './lib/scroll.js'
import App from './App.vue'
import './styles/tokens.css'
import './styles/main.css'
import './styles/ds.css'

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
    scrollBehavior,
  },
  ({ app, router, isClient }) => {
    app.directive('reveal', reveal)
    if (isClient) initAnalytics(router)
    // /cards/index.html — тот же файл, что и /cards/, но роутер показывал на нём 404
    if (isClient) router.beforeEach((to) => (to.path.endsWith('/index.html') ? { path: to.path.slice(0, -10), query: to.query, hash: to.hash, replace: true } : undefined))
    // После перехода фокус — в начало новой страницы или на блок из ссылки (форма #trial): иначе клавиатура и диктор остаются на ссылке, которой уже нет
    if (isClient) {
      router.afterEach((to, from, failure) => {
        if (failure || !from.matched.length || (samePath(to.path) === samePath(from.path) && (!to.hash || to.hash === from.hash))) return
        nextTick(() => (document.getElementById(to.hash.slice(1)) || document.getElementById('main'))?.focus({ preventScroll: true }))
      })
    }
    if (isClient) {
      const el = document.getElementById('loader')
      if (el) {
        const t0 = performance.now()
        // заставка: полная версия только при первом заходе за сессию, дальше не задерживает контент
        let seen = false
        try { seen = sessionStorage.getItem('splash-seen') === '1'; sessionStorage.setItem('splash-seen', '1') } catch {}
        const MIN = seen ? 0 : 1000
        const finish = () => {
          if (el.classList.contains('done')) return
          el.classList.add('done')
          setTimeout(() => el.remove(), 1100)
        }
        setTimeout(finish, Math.max(0, MIN - (performance.now() - t0)))
        setTimeout(finish, 5000)
      }
    }
  },
  // Подхватываем готовую разметку, а не рисуем страницу второй раз. Всё, что зависит от времени, адреса и экрана, включается после монтирования.
  { hydration: true },
)
