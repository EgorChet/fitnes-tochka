<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSeo } from '../composables/useSeo.js'
import { days, slots, halls, ages, trainers, programNames, isProgram, programCount, sameName, minutes, moscowNow } from '../lib/schedule.js'
import { plural } from '../lib/format.js'
import { keepScroll } from '../lib/scroll.js'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import SignupDialog from '../components/SignupDialog.vue'

useSeo({
  title: 'Расписание групповых занятий',
  description: 'Расписание групповых занятий фитнес-клуба «Фитнес Точка» в Косино и Новокосино: йога, пилатес, сайкл, бокс, степ, табата, стретчинг и другие программы по дням недели.',
  path: '/schedule',
  crumbs: [{ name: 'Расписание', path: '/schedule' }],
})

const route = useRoute()
const router = useRouter()
const pick = ref(null) // занятие, на которое записываются

// В пререндере — вся неделя (её видят поисковики и посетители без JS).
// Время и фильтры из адреса подключаются после гидратации.
const now = ref(null)
let timer = 0
onMounted(() => {
  now.value = moscowNow()
  timer = setInterval(() => (now.value = moscowNow()), 30_000)
})
onBeforeUnmount(() => clearInterval(timer))

// Всё состояние живёт в адресе: ссылкой на выбранный день и программу можно поделиться
const param = (k, ok) => computed(() => { const v = now.value && route.query[k]; return typeof v === 'string' && ok(v) ? v : '' })
const program = param('class', (v) => programNames.includes(v))
const coach = param('coach', (v) => trainers.some((t) => sameName(t, v)))
const hall = param('hall', (v) => halls.includes(v))
const age = param('age', (v) => ages.includes(v))
const dayParam = param('day', (v) => v === 'all' || days.some((d) => String(d.n) === v))
const day = computed(() => {
  if (!now.value || dayParam.value === 'all') return 'all'
  if (dayParam.value) return +dayParam.value
  return program.value || coach.value ? 'all' : now.value.day // программу или тренера ищут по всей неделе
})
const set = (patch) => {
  const query = { ...route.query, ...patch }
  for (const k in query) if (query[k] === '') delete query[k]
  keepScroll()
  router.replace({ query })
}
const filtered = computed(() => !!(program.value || coach.value || hall.value || age.value))
const reset = () => set({ class: '', coach: '', hall: '', age: '' })

const matched = computed(() =>
  slots.filter((s) => (!program.value || isProgram(s, program.value)) && (!coach.value || sameName(s.trainer, coach.value)) && (!hall.value || s.hall === hall.value) && (!age.value || s.age === age.value)),
)
const count = (n) => matched.value.filter((s) => s.day === n).length
const groups = computed(() =>
  days
    .filter((d) => (day.value === 'all' ? count(d.n) : d.n === day.value))
    .map((d) => ({ ...d, list: matched.value.filter((s) => s.day === d.n) })),
)
const words = ['занятие', 'занятия', 'занятий']

// Сколько минут до начала: от текущего момента по кругу недели
const WEEK = 7 * 1440
const until = (s) => ((s.day - now.value.day) * 1440 + minutes(s.start) - now.value.min + 2 * WEEK - 1) % WEEK + 1 // начавшееся сейчас — уже не «ближайшее»
const next = computed(() => {
  if (!now.value) return null
  return matched.value.reduce((a, s) => (!a || until(s) < until(a) ? s : a), null)
})
const state = (s) => {
  if (!now.value) return ''
  if (s.day === now.value.day) {
    if (minutes(s.end) <= now.value.min) return 'past'
    if (minutes(s.start) <= now.value.min) return 'live'
  }
  return until(s) === until(next.value) ? 'next' : '' // одновременные занятия отмечаем все
}
const dayOver = (g) => now.value?.day === g.n && g.list.length && g.list.every((s) => state(s) === 'past')
// Сегодня днём первый экран телефона занимали прошедшие занятия: сворачиваем их, ближайшее видно сразу
// Живёт в адресе: после «Назад» со страницы тренера список той же длины, и прокрутка попадает на место
const showPast = param('past', (v) => v === '1')
const pastToday = (g) => (day.value === 'all' || showPast.value || dayOver(g) ? 0 : g.list.filter((s) => state(s) === 'past').length)
const shown = (g) => (pastToday(g) ? g.list.filter((s) => state(s) !== 'past') : g.list)
const isToday = (n) => now.value?.day === n
const dayName = (n) => days.find((d) => d.n === n).full.toLowerCase()
</script>

<template>
  <PageHero image="gym-cardio-2.webp" lead="Выберите день недели и подберите удобное время любимых занятий. Расписание может меняться — актуальное время уточняйте на рецепции." :crumbs="[{ name: 'Расписание', path: '/schedule' }]">
    <template #title>Расписание <em>занятий</em></template>
  </PageHero>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="daybar" role="group" aria-label="День недели">
        <button v-for="d in days" :key="d.n" type="button" class="day" :class="{ 'is-empty': !count(d.n) }" :aria-pressed="day === d.n" :aria-label="`${d.full}${isToday(d.n) ? ', сегодня' : ''}, ${plural(count(d.n), words)}`" @click="set({ day: String(d.n), past: '' })">
          <b>{{ d.short }}</b><small>{{ isToday(d.n) ? 'сегодня' : count(d.n) }}</small>
        </button>
        <button type="button" class="day" :aria-pressed="day === 'all'" :aria-label="`Вся неделя, ${plural(matched.length, words)}`" @click="set({ day: 'all', past: '' })"><b>Все</b><small>неделя</small></button>
      </div>

      <div class="sfilters" role="group" aria-label="Фильтры расписания">
        <label class="sfilter"><span>Программа</span>
          <select class="input" :value="program" @change="set({ class: $event.target.value })"><option value="">Все программы</option><option v-for="p in programNames" :key="p" :value="p">{{ p }} ({{ programCount(p) }})</option></select>
        </label>
        <label class="sfilter"><span>Тренер</span>
          <select class="input" :value="trainers.find((t) => sameName(t, coach)) || ''" @change="set({ coach: $event.target.value })"><option value="">Все тренеры</option><option v-for="t in trainers" :key="t" :value="t">{{ t }}</option></select>
        </label>
        <label class="sfilter"><span>Зал</span>
          <select class="input" :value="hall" @change="set({ hall: $event.target.value })"><option value="">Все залы</option><option v-for="h in halls" :key="h" :value="h">{{ h }}</option></select>
        </label>
        <label class="sfilter"><span>Возраст</span>
          <select class="input" :value="age" @change="set({ age: $event.target.value })"><option value="">Любой</option><option v-for="a in ages" :key="a" :value="a">{{ a }}</option></select>
        </label>
      </div>
      <div class="sfound">
        <p role="status">{{ day === 'all' ? 'Вся неделя' : days.find((d) => d.n === day).full }}: {{ plural(groups.reduce((n, g) => n + g.list.length, 0), words) }}</p>
        <button v-if="filtered" type="button" class="more" @click="reset">Сбросить фильтры</button>
      </div>

      <template v-for="g in groups" :key="g.n">
        <h2 v-if="g.list.length" class="sday">{{ g.full }} <span v-if="isToday(g.n)" class="chip">Сегодня</span></h2>
        <p v-if="dayOver(g) && day !== 'all' && next && next.day !== g.n" class="sday__over">На сегодня занятия закончились. <button type="button" class="more" @click="set({ day: String(next.day) })">Ближайшее — {{ dayName(next.day) }}, {{ next.start }}</button></p>
        <button v-if="pastToday(g)" type="button" class="more sday__past" @click="set({ past: '1' })">Показать прошедшие ({{ pastToday(g) }})</button>
        <div v-if="g.list.length" class="slots">
          <article v-for="s in shown(g)" :key="s.id" class="slot" :class="state(s) && `slot--${state(s)}`">
            <div class="slot__time">{{ s.start }}<small>до {{ s.end }}</small></div>
            <div class="slot__title">
              <h3>{{ s.title }}</h3>
              <span v-if="state(s) === 'live'" class="chip slot__live">Сейчас идёт</span>
              <span v-if="state(s) === 'next'" class="chip slot__next">Ближайшее</span>
              <span v-if="state(s) === 'past'" class="chip chip--plain">Прошло</span>
              <span v-if="s.recruiting" class="chip">Идёт набор</span>
              <span v-if="s.booking" class="chip chip--plain">Нужна запись</span>
            </div>
            <div class="slot__meta">
              <span class="slot__who"><router-link v-if="s.coachSlug" :to="`/coaches/${s.coachSlug}`">{{ s.trainer }}</router-link><template v-else>{{ s.trainer }}</template></span>
              <span class="slot__where">{{ [s.hall, s.age].filter(Boolean).join(' · ') }}</span>
            </div>
            <button type="button" class="slot__go" :aria-label="`Записаться: ${s.title}, ${dayName(s.day)}, ${s.start}`" @click="pick = s">Записаться</button>
          </article>
        </div>
      </template>
      <div v-if="!groups.some((g) => g.list.length)" class="empty">
        <p>{{ day === 'all' ? 'По выбранным фильтрам занятий нет.' : 'В этот день по выбранным фильтрам занятий нет.' }}</p>
        <button v-if="day !== 'all' && matched.length" type="button" class="btn btn--sm" @click="set({ day: 'all', past: '' })">Показать на неделе ({{ matched.length }})</button>
        <button v-else type="button" class="btn btn--sm" @click="reset">Сбросить фильтры</button>
      </div>
      <p class="muted" style="margin-top:28px;font-size:0.9rem">Расписание по состоянию на начало декабря 2026. Актуальное время и запись — по телефону отдела продаж.</p>
    </div>
  </section>
  <SignupDialog v-model="pick" />
  <CtaBand />
</template>
