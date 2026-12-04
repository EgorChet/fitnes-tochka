<script setup>
import { computed } from 'vue'
import { useSeo } from '../composables/useSeo.js'
import legal from '../data/legal.json'
import PageHero from '../components/PageHero.vue'

const props = defineProps({ doc: { type: String, required: true } })
const titles = { privacy: 'Политика конфиденциальности', consent: 'Согласие на обработку персональных данных' }
const title = titles[props.doc]

useSeo({
  title,
  description: `${title} сайта фитнес-клуба «Фитнес Точка».`,
  path: `/${props.doc}`,
  crumbs: [{ name: title, path: `/${props.doc}` }],
})

// Заголовок — короткая строка без точки в конце; всё остальное — абзацы
const blocks = computed(() => {
  const lines = legal[props.doc].filter((l, i) => !(i < 2 && l === title) && l !== title)
  return lines.map((t) => ({ t, h: t.length < 90 && !/[.;:,]$/.test(t) && !/^\d+\.\d+/.test(t) }))
})
</script>

<template>
  <PageHero :title="title" :crumbs="[{ name: title }]" />
  <section class="section" style="padding-top:0">
    <div class="container legal">
      <template v-for="(b, i) in blocks" :key="i">
        <h2 v-if="b.h">{{ b.t }}</h2>
        <p v-else>{{ b.t }}</p>
      </template>
    </div>
  </section>
</template>
