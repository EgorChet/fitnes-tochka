<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { img } from '../data/site.js'
const props = defineProps({
  image: String,
  eyebrow: String,
  title: String,
  lead: String,
  crumbs: { type: Array, default: () => [] },
})
const route = useRoute()
const norm = (p) => (p || '').replace(/\/$/, '')
// the current page is already the H1: crumbs only list its parents
const parents = computed(() => props.crumbs.filter((c) => c.path && norm(c.path) !== norm(route.path)))
</script>

<template>
  <section class="page-hero" :class="{ 'has-img': image }">
    <div v-if="image" class="page-hero__img" aria-hidden="true"><img :src="img(image)" alt="" width="1200" height="800" fetchpriority="high" /></div>
    <div class="container">
      <nav v-if="parents.length" class="crumbs" aria-label="Хлебные крошки">
        <router-link to="/">Главная</router-link>
        <template v-for="c in parents" :key="c.path">
          <span aria-hidden="true">/</span>
          <router-link v-if="c.path" :to="c.path">{{ c.name }}</router-link>
        </template>
      </nav>
      <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
      <!-- длинные слова («конфиденциальности») не помещаются в телефон обычным кеглем -->
      <h1 :class="{ 'is-long': /\S{15,}/.test(title || '') }"><slot name="title">{{ title }}</slot></h1>
      <p v-if="lead">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
