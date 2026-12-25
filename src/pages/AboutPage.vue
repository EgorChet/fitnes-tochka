<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img, imgSet } from '../data/site.js'
import { zones, advantages } from '../data/content.js'
import PageHero from '../components/PageHero.vue'
import ClampText from '../components/ClampText.vue'
import CtaBand from '../components/CtaBand.vue'

useSeo({
  title: 'О клубе',
  description: 'Фитнес Точка в Косино и Новокосино: тренажёрный зал с оборудованием от мировых производителей, кардиозона, кросс-тренинг, залы групповых программ, детский клуб, сауна, хаммам и SPA.',
  path: '/about',
  crumbs: [{ name: 'О клубе', path: '/about' }],
})
const lockers = [img('locker-1.webp'), img('locker-2.webp')]
</script>

<template>
  <PageHero image="gym-hero.webp" eyebrow="О клубе" lead="Место, где собираются люди, которые следят за здоровьем и физической формой. Индивидуальный подход, программы тренировок и дружелюбная атмосфера." :crumbs="[{ name: 'О клубе', path: '/about' }]">
    <template #title>Вместе <em>лучше</em></template>
  </PageHero>

  <section class="section" style="padding-top:0">
    <div class="container">
      <div class="grid grid--tight">
        <div v-for="(a, i) in advantages" :key="a" v-reveal="i * 70" class="card"><div class="card__body"><span class="chip">0{{ i + 1 }}</span><h3>{{ a }}</h3></div></div>
      </div>
    </div>
  </section>

  <section v-for="(z, i) in zones.slice(0, 3)" :key="z.id" class="section" :class="{ 'section--alt': i % 2 === 0 }">
    <div class="container">
      <div class="split" :class="{ 'split--reverse': i % 2 }">
        <div v-reveal><span class="eyebrow">{{ z.title }}</span><h2>{{ z.title }}</h2><p style="margin-top:20px" class="muted">{{ z.text }}</p></div>
        <div v-reveal="100" class="split__media"><img :src="img(z.img)" :srcset="imgSet(z.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="z.title" loading="lazy" width="900" height="720" /></div>
      </div>
      <div class="grid" style="margin-top:40px">
        <article v-for="it in z.items" :key="it.title" v-reveal class="card">
          <div class="card__media"><img :src="img(it.img)" :srcset="imgSet(it.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="it.title" loading="lazy" width="800" height="600" /></div>
          <div class="card__body"><h3>{{ it.title }}</h3><ClampText :text="it.text" :label="it.title" /></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">Раздевалки</span><h2>Обновлённые, <em>просторные</em></h2></div><p>Новые шкафчики, удобное зонирование, улучшенная вентиляция и всё необходимое.</p></div>
      <div class="grid"><div v-for="l in lockers" :key="l" v-reveal class="card"><div class="card__media" style="aspect-ratio:16/10"><img :src="l" alt="Раздевалка клуба" loading="lazy" width="900" height="560" /></div></div></div>
    </div>
  </section>

  <CtaBand />
</template>
