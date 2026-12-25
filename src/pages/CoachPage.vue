<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '../composables/useSeo.js'
import { img, SITE_URL } from '../data/site.js'
import coaches from '../data/coaches.json'
import { slots, sameName } from '../lib/schedule.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'
import NotFound from './NotFoundPage.vue'

const route = useRoute()
const coach = computed(() => coaches.find((c) => c.slug === route.params.slug))
const own = computed(() => (coach.value ? slots.filter((s) => sameName(s.trainer, coach.value.name)) : []))
const classes = computed(() => [...new Set(own.value.map((s) => s.title))])
const sched = (title) => ({ path: '/schedule', query: { ...(title && { class: title }), coach: own.value[0].trainer } })

if (coach.value) {
  const c = coach.value
  useSeo({
    title: `${c.name} — ${c.role.toLowerCase()}`,
    description: `${c.name}, ${c.role.toLowerCase()} фитнес-клуба «Фитнес Точка» (Косино, Новокосино). ${c.spec.length > 120 ? `${c.spec.slice(0, 120).trim()}…` : c.spec}`,
    path: `/coaches/${c.slug}`,
    image: c.photo.replace('img/', ''),
    type: 'profile',
    crumbs: [{ name: 'Тренеры', path: '/coaches' }, { name: c.name, path: `/coaches/${c.slug}` }],
    ld: [{ '@context': 'https://schema.org', '@type': 'Person', name: c.name, jobTitle: c.role, image: `${SITE_URL}/${c.photo}`, worksFor: { '@id': `${SITE_URL}/#club` } }],
  })
}
</script>

<template>
  <NotFound v-if="!coach" />
  <template v-else>
    <PageHero :eyebrow="coach.role" :title="coach.name" :crumbs="[{ name: 'Тренеры', path: '/coaches' }, { name: coach.name }]" />
    <section class="section" style="padding-top:0">
      <div class="container coach-page">
        <div class="coach"><img :src="img(coach.photo.replace('img/', ''))" :alt="coach.name" width="640" height="853" /></div>
        <div>
          <template v-if="coach.spec"><h2>Специализация</h2><p>{{ coach.spec }}</p></template>
          <template v-if="coach.about.length"><h2>О тренере</h2><p v-for="(a, i) in coach.about" :key="i">{{ a }}</p></template>
          <template v-if="classes.length"><h2>Ведёт занятия</h2><div class="chip-links"><router-link v-for="c in classes" :key="c" class="chip chip--plain" :to="sched(c)">{{ c }}</router-link></div><router-link class="link-arrow" :to="sched()">Расписание тренера</router-link></template>
          <div class="lead" style="margin-top:40px"><LeadForm :source="`Тренер: ${coach.name}`" :note="`Тренер: ${coach.name}`" title="Записаться к тренеру" text="Оставьте номер — согласуем удобное время." /></div>
        </div>
      </div>
    </section>
  </template>
</template>
