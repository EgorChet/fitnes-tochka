<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../data/site.js'

// Баннер не должен вести на страницу, где посетитель уже находится
const route = useRoute()
const at = (p) => route.path.replace(/\/$/, '') === p
const main = computed(() => (at('/cards') ? { to: '/contacts#trial', label: 'Записаться на пробное' } : { to: '/cards', label: 'Выбрать карту' }))
const tiles = computed(() =>
  [
    { to: '/schedule', title: 'Расписание', text: 'Подберите удобное время занятий под ваш распорядок дня.' },
    { to: '/contacts#trial', title: 'Пробное занятие', text: 'Познакомьтесь с клубом на бесплатной тренировке.' },
    { to: '/coaches', title: 'Тренеры', text: 'Опытные тренеры с профильным образованием и спортивными достижениями.' },
    { to: '/contacts', title: 'Связаться с нами', text: 'Остались вопросы? Мы всегда на связи.' },
  ]
    .filter((t) => !at(t.to) && t.to !== main.value.to && (t.to !== '/coaches' || at('/schedule') || at('/cards'))),
)
</script>

<template>
  <section class="section">
    <div class="container">
      <div v-reveal class="cta-band">
        <div>
          <span class="eyebrow" style="color:#fff">Клубная карта</span>
          <h2>Присоединяйся к нам</h2>
          <p>Беспроцентная рассрочка, помесячная оплата и бесплатный тест-драйв клуба. Подберём карту под ваш график и бюджет.</p>
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <router-link class="btn" :to="main.to">{{ main.label }}</router-link>
            <a class="btn btn--ghost" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
          </div>
        </div>
        <div class="cta-tiles">
          <router-link v-for="t in tiles" :key="t.to" class="cta-tile" :to="t.to"><b>{{ t.title }}</b><span>{{ t.text }}</span></router-link>
        </div>
      </div>
    </div>
  </section>
</template>
