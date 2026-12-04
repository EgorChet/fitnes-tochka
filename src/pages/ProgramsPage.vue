<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img } from '../data/site.js'
import { programs } from '../data/content.js'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'

useSeo({
  title: 'Групповые программы',
  description: 'Групповые программы в «Фитнес Точке»: сайкл, бокс, памп, пилатес, йога, стретчинг, степ, зумба, тай-бо, функционал и другие. Занятия для любого уровня подготовки, Косино и Новокосино.',
  path: '/programs',
  crumbs: [{ name: 'Программы', path: '/programs' }],
})
</script>

<template>
  <PageHero eyebrow="Программы" lead="Более 30 групповых программ для любого уровня подготовки — от мягкого стретчинга до высокоинтенсивных тренировок." :crumbs="[{ name: 'Программы', path: '/programs' }]">
    <template #title>Групповые <em>программы</em></template>
  </PageHero>
  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="grid">
        <article v-for="(p, i) in programs" :key="p.title" v-reveal="(i % 4) * 70" class="card">
          <div class="card__media"><img :src="img(p.img)" :alt="`Групповая программа: ${p.title}`" loading="lazy" width="800" height="600" /></div>
          <div class="card__body"><span class="chip chip--plain">{{ p.level }}</span><h3>{{ p.title }}</h3><p>{{ p.text }}</p></div>
        </article>
      </div>
      <p class="muted" style="margin-top:36px">Время занятий — в <router-link class="link-arrow" to="/schedule">расписании</router-link>.</p>
    </div>
  </section>
  <CtaBand />
</template>
