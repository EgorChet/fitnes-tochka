<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSeo } from '../composables/useSeo.js'
import { img, SITE_URL, site } from '../data/site.js'
import { news } from '../data/content.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'
import NotFound from './NotFoundPage.vue'

const route = useRoute()
const post = computed(() => news.find((n) => n.slug === route.params.slug))
const fmt = (d) => new Date(d).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

if (post.value) {
  const p = post.value
  useSeo({
    title: p.title,
    description: p.lead,
    path: `/news/${p.slug}`,
    image: p.img,
    type: 'article',
    crumbs: [{ name: 'Новости и акции', path: '/news' }, { name: p.title, path: `/news/${p.slug}` }],
    ld: [{
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: p.title,
      datePublished: p.date,
      image: `${SITE_URL}/img/${p.img}`,
      author: { '@type': 'Organization', name: site.name },
      publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: `${SITE_URL}/img/logo-icon.webp` } },
    }],
  })
}
</script>

<template>
  <NotFound v-if="!post" />
  <template v-else>
    <PageHero :eyebrow="`${post.tag} · ${fmt(post.date)}`" :title="post.title" :lead="post.lead" :crumbs="[{ name: 'Новости и акции', path: '/news' }, { name: post.tag }]" />
    <section class="section" style="padding-top:0">
      <div class="container">
        <div class="post">
          <div class="post__cover banner"><img class="banner__bg" :src="img(post.img)" alt="" aria-hidden="true" width="1200" height="800" /><img class="banner__img" :src="img(post.img)" :alt="post.title" width="1200" height="800" /></div>
          <div v-if="post.offers" class="offers" :class="`offers--${post.offers.length}`">
            <div v-for="(o, i) in post.offers" :key="i" class="offer"><b>{{ o.big }}</b><span>{{ o.text }}</span></div>
          </div>
          <router-link v-if="post.tag === 'Акция'" class="btn offer-cta" to="/contacts#trial">Получить предложение</router-link>
          <template v-for="(b, i) in post.blocks" :key="i">
            <h2 v-if="b.h">{{ b.h }}</h2>
            <p v-if="b.p">{{ b.p }}</p>
            <ul v-if="b.list"><li v-for="li in b.list" :key="li">{{ li }}</li></ul>
          </template>
          <div class="lead" style="margin-top:48px"><LeadForm :source="`Новость: ${post.title}`" :note="`Новость: ${post.title}`" title="Узнать условия" text="Оставьте номер — расскажем подробности и подберём вариант." /></div>
        </div>
      </div>
    </section>
  </template>
</template>
