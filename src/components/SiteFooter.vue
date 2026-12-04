<script setup>
import { nav, site, img } from '../data/site.js'
const year = new Date().getFullYear()
const base = import.meta.env.BASE_URL
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-logo">
          <img :src="img('logo-white.svg')" alt="Фитнес Точка" width="260" height="30" loading="lazy" />
          <p class="muted">{{ site.tagline }}.<br />Тренажёрный зал, групповые программы, детский клуб и SPA.</p>
        </div>
        <div>
          <h4>Разделы</h4>
          <ul>
            <li v-for="n in nav" :key="n.to"><router-link :to="n.to">{{ n.label }}</router-link></li>
          </ul>
        </div>
        <div>
          <h4>Контакты</h4>
          <ul>
            <li>{{ site.address.locality }}, {{ site.address.street }}</li>
            <li>Рецепция: <a :href="`tel:${site.phones.reception.href}`">{{ site.phones.reception.label }}</a></li>
            <li>Отдел продаж: <a :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a></li>
            <li><a :href="`mailto:${site.email}`">{{ site.email }}</a></li>
          </ul>
        </div>
        <div>
          <h4>Мы на связи</h4>
          <ul>
            <li><a :href="site.social.telegram" target="_blank" rel="noopener">Telegram</a></li>
            <li><a :href="site.social.whatsapp" target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a :href="site.social.vk" target="_blank" rel="noopener">ВКонтакте</a></li>
            <li><a :href="site.social.maps" target="_blank" rel="noopener">Мы на Яндекс Картах</a></li>
          </ul>
        </div>
      </div>
      <div class="legal-line">
        <span>© {{ year }} {{ site.name }}</span>
        <span>{{ site.legalName }}, ИНН {{ site.inn }}, КПП {{ site.kpp }}</span>
        <span>{{ site.address.postalCode }}, {{ site.address.locality }}, {{ site.address.street }}</span>
        <router-link to="/privacy">Политика конфиденциальности</router-link>
        <router-link to="/consent">Согласие на обработку данных</router-link>
        <a :href="`${base}docs/pravila-kluba.pdf`" target="_blank" rel="noopener">Правила клуба</a>
        <a :href="`${base}docs/prilozhenie-k-dogovoru.docx`" target="_blank" rel="noopener">Приложение к договору</a>
      </div>
    </div>
  </footer>
</template>
