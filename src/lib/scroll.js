/** GitHub Pages открывает /schedule/ со слешем, ссылки сайта без него: это одна и та же страница */
export const samePath = (p) => p.replace(/(.)\/$/, '$1')

/** Фильтры расписания меняют только адрес: страницу при этом прокручивать нельзя.
 *  Любой другой переход (в том числе повторный клик по текущему пункту меню) ведёт к началу страницы. */
let keep = false
export const keepScroll = () => { keep = true }
export function scrollBehavior(to, from, saved) {
  const stay = keep
  keep = false
  // instant: в CSS включена плавная прокрутка, без этого новая страница «проезжала» снизу вверх
  if (saved) return { ...saved, behavior: 'instant' }
  if (stay) return false
  if (to.hash) return { el: to.hash, top: 90, behavior: 'smooth' }
  if (!from.matched.length) return false // первая загрузка: посетитель мог уже начать прокручивать
  return { top: 0, behavior: samePath(to.path) === samePath(from.path) ? 'smooth' : 'instant' }
}

/** Поле с ошибкой видно целиком, вместе с подписью: браузер не прокручивает, если поле хоть краем на экране, и оно оставалось под шапкой.
 *  Отступы под шапку и нижнюю плашку берутся из scroll-padding.
 *  instant: плавная прокрутка изредка не срабатывала сразу после focus(), и поле оставалось под шапкой. */
export const showFocused = () => document.activeElement?.closest('.field, label')?.scrollIntoView({ block: 'nearest', behavior: 'instant' })

/** Переводит фокус в начало блока (после перехода или по ссылке «Перейти к содержимому»).
 *  tabindex стоит, только пока фокус здесь: с постоянным нажатие на обычный текст и Tab отбрасывали в начало блока. */
export function focusBlock(el) {
  if (!el) return
  const off = () => {
    el.removeAttribute('tabindex')
    el.removeEventListener('blur', off)
    document.removeEventListener('pointerdown', off, true)
  }
  el.tabIndex = -1
  el.focus({ preventScroll: true })
  el.addEventListener('blur', off)
  document.addEventListener('pointerdown', off, true)
}
