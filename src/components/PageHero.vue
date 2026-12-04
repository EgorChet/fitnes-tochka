<script setup>
import { img } from '../data/site.js'
defineProps({
  image: String,
  eyebrow: String,
  title: String,
  lead: String,
  crumbs: { type: Array, default: () => [] },
})
</script>

<template>
  <section class="page-hero" :class="{ 'has-img': image }">
    <div v-if="image" class="page-hero__img" aria-hidden="true"><img :src="img(image)" alt="" width="1200" height="800" fetchpriority="high" /></div>
    <div class="container">
      <nav v-if="crumbs.length" class="crumbs" aria-label="Хлебные крошки">
        <router-link to="/">Главная</router-link>
        <template v-for="c in crumbs" :key="c.path">
          <span>/</span>
          <router-link v-if="c.path" :to="c.path">{{ c.name }}</router-link>
        </template>
      </nav>
      <span v-if="eyebrow" class="eyebrow">{{ eyebrow }}</span>
      <h1><slot name="title">{{ title }}</slot></h1>
      <p v-if="lead">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
