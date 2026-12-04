<script setup>
import { site } from '../data/site.js'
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
            <router-link class="btn" to="/cards">Выбрать карту</router-link>
            <a class="btn btn--ghost" :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>
          </div>
        </div>
        <div class="cta-tiles">
          <router-link class="cta-tile" to="/schedule"><b>Расписание</b><span>Подберите удобное время занятий под ваш распорядок дня.</span></router-link>
          <router-link class="cta-tile" to="/contacts#trial"><b>Пробное занятие</b><span>Познакомьтесь с клубом на бесплатной тренировке.</span></router-link>
          <router-link class="cta-tile" to="/contacts"><b>Связаться с нами</b><span>Остались вопросы? Мы всегда на связи.</span></router-link>
        </div>
      </div>
    </div>
  </section>
</template>
