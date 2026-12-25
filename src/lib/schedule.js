import schedule from '../data/schedule.json'
import coaches from '../data/coaches.json'

export const days = [
  { n: 1, short: 'Пн', full: 'Понедельник' },
  { n: 2, short: 'Вт', full: 'Вторник' },
  { n: 3, short: 'Ср', full: 'Среда' },
  { n: 4, short: 'Чт', full: 'Четверг' },
  { n: 5, short: 'Пт', full: 'Пятница' },
  { n: 6, short: 'Сб', full: 'Суббота' },
  { n: 0, short: 'Вс', full: 'Воскресенье' },
]
const order = (n) => (n + 6) % 7 // неделя начинается с понедельника

// Порядок слов в имени и «ё» в расписании и в карточках тренеров отличаются
const norm = (s) => String(s || '').toLowerCase().replace(/ё/g, 'е').split(/\s+/).sort().join(' ')
const cards = new Map(coaches.map((c) => [norm(c.name), c]))
export const sameName = (a, b) => norm(a) === norm(b)

export const slots = schedule
  .map((s, i) => { const c = cards.get(norm(s.trainer)); return { ...s, id: i, trainer: c?.name || s.trainer, coachSlug: c?.slug } })
  .sort((a, b) => order(a.day) - order(b.day) || a.start.localeCompare(b.start))

/** Программа с сайта → названия занятий в расписании. Только те, где название программы прямо
 *  стоит в названии занятия; остальные программы ссылку в расписание не получают. */
const GROUPS = {
  Йога: ['Йога', 'Студия ЙОГА', 'Студия ЙОГА + ГАМАК'],
  Степ: ['СТЕП Уровень 1.5', 'СТЕП Уровень 2.5'],
  Латина: ['Латина', 'Студия ЛАТИНА'],
  Пресс: ['Пресс+стретчинг', 'Студия Хард ПРЕСС & МФР'],
  Стретчинг: ['Стретчинг', 'Пресс+стретчинг'],
  'Тайский бокс': ['Студия Тайский бокс'],
}
const titles = [...new Set(slots.map((s) => s.title))]
export const isProgram = (s, name) => (GROUPS[name] || [name]).includes(s.title)
export const programCount = (name) => slots.filter((s) => isProgram(s, name)).length
export const programNames = [...new Set([...titles, ...Object.keys(GROUPS)])].sort((a, b) => a.localeCompare(b, 'ru', { numeric: true }))
export const trainers = [...new Set(slots.map((s) => s.trainer))].sort((a, b) => a.localeCompare(b, 'ru'))
export const halls = [...new Set(slots.map((s) => s.hall).filter(Boolean))]
export const ages = [...new Set(slots.map((s) => s.age).filter(Boolean))]

export const minutes = (t) => { const [h, m] = t.split(':'); return h * 60 + +m }

/** День недели (0 — вс) и минуты от полуночи по Москве, где бы ни был посетитель. */
export function moscowNow(date = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Moscow', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date).map((x) => [x.type, x.value]))
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: p.hour * 60 + +p.minute }
}
