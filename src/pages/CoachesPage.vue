<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img } from '../data/site.js'
import coaches from '../data/coaches.json'
import { plural } from '../lib/format.js'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'

useSeo({
  title: 'Тренеры клуба',
  description: 'Тренеры фитнес-клуба «Фитнес Точка» в Косино и Новокосино: инструкторы групповых программ, тренажёрного зала и детского фитнеса. Квалификация, специализация, опыт.',
  path: '/coaches',
  crumbs: [{ name: 'Тренеры', path: '/coaches' }],
})
const groups = [
  { id: 'group', title: 'Групповые программы' },
  { id: 'gym', title: 'Тренажёрный зал' },
  { id: 'kids', title: 'Детский фитнес' },
]
</script>

<template>
  <PageHero image="gym-rack.webp" eyebrow="Команда" lead="Опытные тренеры с профильным образованием и спортивными достижениями. Подберут программу под вашу цель и уровень подготовки." :crumbs="[{ name: 'Тренеры', path: '/coaches' }]">
    <template #title>Наши <em>тренеры</em></template>
  </PageHero>
  <section class="section section--light" style="padding-top:clamp(64px,8vw,110px)">
    <div class="container">
      <template v-for="g in groups" :key="g.id">
        <h2 class="group-title">{{ g.title }} <small>{{ plural(coaches.filter((c) => c.group === g.id).length, ['специалист', 'специалиста', 'специалистов']) }}</small></h2>
        <div class="coach-grid">
          <router-link v-for="(c, i) in coaches.filter((c) => c.group === g.id)" :key="c.slug" v-reveal="(i % 4) * 60" class="coach" :to="`/coaches/${c.slug}`">
            <img :src="img(c.photo.replace('img/', ''))" :alt="`${c.name}, ${c.role}`" loading="lazy" width="640" height="853" />
            <div class="coach__body"><h3>{{ c.name }}</h3><span>{{ c.role }}</span></div>
          </router-link>
        </div>
      </template>
    </div>
  </section>
  <CtaBand />
</template>
