<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img } from '../data/site.js'
import { news } from '../data/content.js'
import PageHero from '../components/PageHero.vue'

useSeo({
  title: 'Новости и акции',
  description: 'Новости и акции фитнес-клуба «Фитнес Точка» в Косино и Новокосино: пробные тренировки за 0 ₽, новогодние предложения, наборы в детские группы, обновления клуба.',
  path: '/news',
  crumbs: [{ name: 'Новости и акции', path: '/news' }],
})
const fmt = (d) => new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
</script>

<template>
  <PageHero image="gym-treadmills.webp" eyebrow="Новости" lead="Акции, наборы в группы и новости клуба." :crumbs="[{ name: 'Новости и акции', path: '/news' }]">
    <template #title>Новости <em>и акции</em></template>
  </PageHero>
  <section class="section" style="padding-top:0">
    <div class="container grid">
      <router-link v-for="(n, i) in news" :key="n.slug" v-reveal="(i % 3) * 70" class="card" :to="`/news/${n.slug}`">
        <div class="card__media banner"><img class="banner__bg" :src="img(n.img)" alt="" aria-hidden="true" loading="lazy" width="800" height="600" /><img class="banner__img" :src="img(n.img)" :alt="n.title" loading="lazy" width="800" height="600" /></div>
        <div class="card__body"><span class="chip">{{ n.tag }}</span><h3>{{ n.title }}</h3><time :datetime="n.date">{{ fmt(n.date) }}</time></div>
      </router-link>
    </div>
  </section>
</template>
