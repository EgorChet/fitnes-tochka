<script setup>
import { reviews } from '../data/content.js'
import { site } from '../data/site.js'
</script>

<template>
  <section class="section section--alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">О нас говорят</span>
          <h2>Отзывы <em>клиентов</em></h2>
        </div>
        <a class="rating" :href="site.social.maps" target="_blank" rel="noopener">
          <b>5.0</b><span class="stars" aria-hidden="true">★★★★★</span><span class="muted">рейтинг на Яндекс Картах</span>
        </a>
      </div>
    </div>
    <div class="container">
      <div class="reviews" role="region" tabindex="0" aria-label="Отзывы клиентов">
        <figure v-for="r in reviews" :key="r.name" class="review" style="margin:0">
          <span class="stars" role="img" aria-label="5 из 5">★★★★★</span>
          <p>{{ r.text }}</p>
          <footer>{{ r.name }}</footer>
        </figure>
      </div>
    </div>
  </section>
</template>
