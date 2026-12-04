// Слой аналитики. Яндекс Метрика подключается ТОЛЬКО если задан VITE_YM_ID —
// без него ничего не загружается и не отправляется (в dev цели пишутся в консоль).
// Названия целей перечислены в README (раздел «Цели Метрики»).
const YM_ID = Number(import.meta.env.VITE_YM_ID) || 0

export const goal = (name, params) => {
  if (typeof window === 'undefined') return
  if (YM_ID && typeof window.ym === 'function') window.ym(YM_ID, 'reachGoal', name, params)
  else if (import.meta.env.DEV) console.info('[goal]', name, params || '')
}

function loadMetrika() {
  window.ym =
    window.ym ||
    function () {
      ;(window.ym.a = window.ym.a || []).push(arguments)
    }
  window.ym.l = Date.now()
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://mc.yandex.ru/metrika/tag.js'
  document.head.appendChild(s)
  window.ym(YM_ID, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: false, defer: true })
}

// Клики по контактам → цели (работает на любых ссылках сайта).
const CLICK_GOALS = [
  [/^tel:/i, 'phone_click'],
  [/wa\.me|whatsapp\.com/i, 'whatsapp_click'],
  [/t\.me\//i, 'telegram_click'],
  [/vk\.com/i, 'vk_click'],
  [/^mailto:/i, 'email_click'],
  [/yandex\.ru\/maps/i, 'maps_click'],
]

export function initAnalytics(router) {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a) return
      const href = a.getAttribute('href') || ''
      for (const [re, name] of CLICK_GOALS) if (re.test(href)) return goal(name, { href })
    },
    { capture: true },
  )
  if (!YM_ID) return
  const start = () => {
    loadMetrika()
    // вся навигация — SPA, поэтому каждый переход после первой загрузки отправляем как просмотр
    router.afterEach((to, from) => {
      if (!from.matched.length || from.fullPath === to.fullPath) return // первый заход уже учтён начальным hit
      // даём странице обновить title, потом шлём просмотр
      setTimeout(() => typeof window.ym === 'function' && window.ym(YM_ID, 'hit', location.origin + to.fullPath, { title: document.title }), 200)
    })
    window.ym(YM_ID, 'hit', location.href)
  }
  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
}
