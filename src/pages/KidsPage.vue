<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img, imgSet } from '../data/site.js'
import { kidsPrograms } from '../data/content.js'
import PageHero from '../components/PageHero.vue'
import ClampText from '../components/ClampText.vue'
import CtaBand from '../components/CtaBand.vue'
import LeadForm from '../components/LeadForm.vue'

useSeo({
  title: 'Детям и подросткам',
  description: 'Детский клуб в Косино и Новокосино: игровая комната для детей 3–13 лет, художественная гимнастика, каратэ, кудо, дзюдо, хип-хоп, хореография, акробатика, программы для подростков 13–17 лет.',
  path: '/kids',
  crumbs: [{ name: 'Детям и подросткам', path: '/kids' }],
})
const kids = kidsPrograms.filter((p) => p.age === '3–13 лет')
const teens = kidsPrograms.filter((p) => p.age === '13–17 лет')
</script>

<template>
  <PageHero image="zone-kids.webp" eyebrow="Детям и подросткам" lead="Среди большого выбора направлений каждый ребёнок найдёт занятие по душе. Программы разработаны с учётом детской и юношеской физиологии; тренеры имеют профильное образование и опыт." :crumbs="[{ name: 'Детям и подросткам', path: '/kids' }]">
    <template #title>Здоровье <em>с детства</em></template>
  </PageHero>

  <section class="section" style="padding-top:0">
    <div class="container split">
      <div v-reveal>
        <span class="eyebrow">Игровая комната</span>
        <h2>Пока вы <em>тренируетесь</em></h2>
        <p style="margin-top:20px" class="muted">Посещать игровую комнату могут дети от 3 до 13 лет в часы её работы, не более 3 часов в день.</p>
      </div>
      <div v-reveal="100" class="split__media"><img :src="img('zone-kids.webp')" :srcset="imgSet('zone-kids.webp')" sizes="(max-width: 720px) 92vw, 560px" alt="Игровая комната для детей" loading="lazy" width="900" height="720" /></div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">3–13 лет</span><h2>Детские <em>секции</em></h2></div><p>Приучайте ребёнка к спорту с самых малых лет.</p></div>
      <div class="grid">
        <article v-for="(p, i) in kids" :key="p.title" v-reveal="(i % 4) * 70" class="card">
          <div class="card__media"><img :src="img(p.img)" :srcset="imgSet(p.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="`Секция: ${p.title}`" loading="lazy" width="800" height="600" /></div>
          <div class="card__body"><span class="chip">{{ p.age }}</span><h3>{{ p.title }}</h3><ClampText :text="p.text" :label="p.title" /></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">13–17 лет</span><h2>Подросткам</h2></div><p>Специальные классы для юношей и девушек.</p></div>
      <div class="grid">
        <article v-for="p in teens" :key="p.title" v-reveal class="card">
          <div class="card__media"><img :src="img(p.img)" :srcset="imgSet(p.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="`Программа: ${p.title}`" loading="lazy" width="800" height="600" /></div>
          <div class="card__body"><span class="chip">{{ p.age }}</span><h3>{{ p.title }}</h3><ClampText :text="p.text" :label="p.title" /></div>
        </article>
      </div>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container"><div class="lead" style="max-width:640px;margin-inline:auto"><LeadForm source="Детям" title="Записать ребёнка" text="Оставьте номер — подберём секцию и расскажем про пробное занятие." button="Записаться" /></div></div>
  </section>
  <CtaBand />
</template>
