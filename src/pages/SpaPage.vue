<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img, imgSet } from '../data/site.js'
import { spaItems } from '../data/content.js'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'
import LeadForm from '../components/LeadForm.vue'

useSeo({
  title: 'SPA-зона: сауна, хаммам, SPA-кабинеты',
  description: 'SPA-зона клуба «Фитнес Точка» в Косино и Новокосино: финская сауна до 100 °C, турецкий хаммам, SPA-кабинеты и массаж. Записаться на процедуры можно без клубной карты.',
  path: '/spa',
  crumbs: [{ name: 'SPA-зона', path: '/spa' }],
})
</script>

<template>
  <PageHero image="spa-sauna.webp" eyebrow="SPA-зона" lead="SPA — отличное дополнение к занятиям фитнесом: приумножает эффект тренировок, повышает работоспособность, ускоряет обмен веществ и укрепляет нервную систему. Быть членом клуба для записи на процедуры необязательно." :crumbs="[{ name: 'SPA-зона', path: '/spa' }]">
    <template #title>Истинное <em>наслаждение</em></template>
  </PageHero>

  <section v-for="(s, i) in spaItems" :key="s.title" class="section" :class="{ 'section--alt': i % 2 === 0 }" style="padding-block:clamp(48px,7vw,90px)">
    <div class="container split" :class="{ 'split--reverse': i % 2 }">
      <div v-reveal><span class="eyebrow">0{{ i + 1 }}</span><h2>{{ s.title }}</h2><p style="margin-top:20px" class="muted">{{ s.text }}</p></div>
      <div v-reveal="100" class="split__media"><img :src="img(s.img)" :srcset="imgSet(s.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="s.title" loading="lazy" width="900" height="720" /></div>
    </div>
  </section>

  <section class="section">
    <div class="container"><div class="lead" style="max-width:640px;margin-inline:auto"><LeadForm source="SPA" title="Записаться на процедуры" text="Оставьте номер — подберём время и процедуру." /></div></div>
  </section>
  <CtaBand />
</template>
