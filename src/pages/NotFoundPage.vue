<script setup>
import { useSeo } from '../composables/useSeo.js'
useSeo({ title: 'Страница не найдена', description: 'Такой страницы нет. Вернитесь на главную страницу фитнес-клуба «Фитнес Точка».', path: '/404', noindex: true })
</script>

<template>
  <section class="notfound container">
    <h1>404</h1>
    <p class="muted">Такой страницы нет — возможно, она переехала.</p>
    <div class="notfound__go"><router-link class="btn" to="/">На главную</router-link><router-link class="btn btn--ghost" to="/schedule">Расписание</router-link><router-link class="btn btn--ghost" to="/cards">Клубные карты</router-link></div>
  </section>
</template>
