<script setup>
import { useSeo } from '../composables/useSeo.js'
import { img, imgSet } from '../data/site.js'
import { programs as base, programsExtra, personalPrograms } from '../data/content.js'
import { programCount } from '../lib/schedule.js'
import { plural } from '../lib/format.js'
import ClampText from '../components/ClampText.vue'
import PageHero from '../components/PageHero.vue'
import CtaBand from '../components/CtaBand.vue'

const programs = [...base, ...programsExtra]
const words = ['занятие', 'занятия', 'занятий']
useSeo({
  title: 'Групповые программы',
  description: 'Групповые и персональные программы в «Фитнес Точке»: сайкл, бокс, памп, пилатес, йога, стретчинг, степ, зумба, тай-бо, функционал, кроссфит, пауэрлифтинг, тайский бокс, TRX, персональные тренировки. Занятия для любого уровня подготовки, Косино и Новокосино.',
  path: '/programs',
  crumbs: [{ name: 'Программы', path: '/programs' }],
})
</script>

<template>
  <PageHero image="zone-group.webp" lead="Более 30 групповых программ для любого уровня подготовки — от мягкого стретчинга до высокоинтенсивных тренировок." :crumbs="[{ name: 'Программы', path: '/programs' }]">
    <template #title>Групповые <em>программы</em></template>
  </PageHero>
  <section class="section section--light" style="padding-top:clamp(64px,8vw,110px)">
    <div class="container">
      <div class="grid">
        <article v-for="(p, i) in programs" :key="p.title" v-reveal="(i % 4) * 70" class="card">
          <div class="card__media"><img :src="img(p.img)" :srcset="imgSet(p.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="`Групповая программа: ${p.title}`" loading="lazy" width="800" height="600" /></div>
          <div class="card__body"><span class="chip chip--plain">{{ p.level }}</span><h3>{{ p.title }}</h3><ClampText :text="p.text" :label="p.title"><router-link v-if="programCount(p.title)" class="to-sched" :to="{ path: '/schedule', query: { class: p.title } }" :aria-label="`${p.title} в расписании: ${plural(programCount(p.title), words)} в неделю`">В расписании</router-link></ClampText></div>
        </article>
      </div>
      <div class="section-head" style="margin-top:80px"><div><span class="eyebrow">Тренажёрный зал</span><h2>Персональные тренировки <em>и малые группы</em></h2></div><p>Индивидуальная работа с тренером и направления для силы, выносливости и результата.</p></div>
      <div class="grid">
        <article v-for="(p, i) in personalPrograms" :key="p.title" v-reveal="(i % 4) * 70" class="card">
          <div class="card__media"><img :src="img(p.img)" :srcset="imgSet(p.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="p.title" loading="lazy" width="800" height="600" /></div>
          <div class="card__body"><span v-if="p.level" class="chip chip--plain">{{ p.level }}</span><h3>{{ p.title }}</h3><ClampText :text="p.text" :label="p.title"><router-link v-if="programCount(p.title)" class="to-sched" :to="{ path: '/schedule', query: { class: p.title } }" :aria-label="`${p.title} в расписании: ${plural(programCount(p.title), words)} в неделю`">В расписании</router-link></ClampText></div>
        </article>
      </div>
      <p class="muted" style="margin-top:36px">Время занятий: <router-link class="link-arrow" to="/schedule">Расписание</router-link></p>
    </div>
  </section>
  <CtaBand />
</template>
