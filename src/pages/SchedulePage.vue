<script setup>
import { ref, computed } from 'vue'
import { useSeo } from '../composables/useSeo.js'
import schedule from '../data/schedule.json'
import coaches from '../data/coaches.json'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'

useSeo({
  title: 'Расписание групповых занятий',
  description: 'Расписание групповых занятий фитнес-клуба «Фитнес Точка» в Косино и Новокосино: йога, пилатес, сайкл, бокс, степ, табата, стретчинг и другие программы по дням недели.',
  path: '/schedule',
  crumbs: [{ name: 'Расписание', path: '/schedule' }],
})

const days = [
  { n: 1, short: 'Пн', full: 'Понедельник' },
  { n: 2, short: 'Вт', full: 'Вторник' },
  { n: 3, short: 'Ср', full: 'Среда' },
  { n: 4, short: 'Чт', full: 'Четверг' },
  { n: 5, short: 'Пт', full: 'Пятница' },
  { n: 6, short: 'Сб', full: 'Суббота' },
  { n: 0, short: 'Вс', full: 'Воскресенье' },
]
const today = new Date().getDay()
const day = ref(1)
const hall = ref('')
const age = ref('')
const halls = [...new Set(schedule.map((s) => s.hall).filter(Boolean))]
const ages = [...new Set(schedule.map((s) => s.age).filter(Boolean))]

const norm = (s) => s.toLowerCase().replace(/ё/g, 'е').split(/\s+/).sort().join(' ')
const coachBySlug = new Map(coaches.map((c) => [norm(c.name), c.slug]))
const link = (t) => coachBySlug.get(norm(t))

const list = computed(() =>
  schedule
    .filter((s) => s.day === day.value && (!hall.value || s.hall === hall.value) && (!age.value || s.age === age.value))
    .sort((a, b) => a.start.localeCompare(b.start)),
)
const counts = (n) => schedule.filter((s) => s.day === n).length
</script>

<template>
  <PageHero image="gym-cardio-2.webp" eyebrow="Расписание" lead="Выберите день недели и подберите удобное время любимых занятий. Расписание может меняться — актуальное время уточняйте на рецепции." :crumbs="[{ name: 'Расписание', path: '/schedule' }]">
    <template #title>Расписание <em>занятий</em></template>
  </PageHero>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="tabs" role="tablist" aria-label="День недели">
        <button v-for="d in days" :key="d.n" class="tab" role="tab" :aria-selected="day === d.n" @click="day = d.n">
          <span>{{ d.short }}</span> <small class="muted">· {{ counts(d.n) }}</small>
        </button>
      </div>
      <div class="filters" aria-label="Фильтры">
        <button class="pill" :aria-pressed="!hall && !age" @click="hall = age = ''">Все</button>
        <button v-for="h in halls" :key="h" class="pill" :aria-pressed="hall === h" @click="hall = hall === h ? '' : h">{{ h }}</button>
        <button v-for="a in ages" :key="a" class="pill" :aria-pressed="age === a" @click="age = age === a ? '' : a">{{ a }}</button>
      </div>

      <h2 style="font-size:2rem;margin-bottom:18px">{{ days.find((d) => d.n === day).full }}</h2>
      <div v-if="list.length" class="slots">
        <article v-for="(s, i) in list" :key="i" class="slot">
          <div class="slot__time">{{ s.start }}<small>до {{ s.end }}</small></div>
          <div class="slot__title">
            {{ s.title }}
            <span v-if="s.recruiting" class="chip">Идёт набор</span>
            <span v-if="s.booking" class="chip chip--plain">Нужна запись</span>
          </div>
          <div class="slot__meta">
            <router-link v-if="link(s.trainer)" :to="`/coaches/${link(s.trainer)}`">{{ s.trainer }}</router-link>
            <template v-else>{{ s.trainer }}</template>
            <template v-if="s.hall"> · {{ s.hall }}</template>
            <template v-if="s.age"> · {{ s.age }}</template>
          </div>
        </article>
      </div>
      <p v-else class="empty">В этот день по выбранным фильтрам занятий нет.</p>
      <p class="muted" style="margin-top:28px;font-size:0.9rem">Расписание по состоянию на начало декабря 2026. Актуальное время и запись — по телефону отдела продаж.</p>
    </div>
  </section>
  <CtaBand />
</template>
