<script setup>
import SocialIcon from './SocialIcon.vue'
import { nav, site, img } from '../data/site.js'
const year = new Date().getFullYear()
const base = import.meta.env.BASE_URL
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="ft-top">
        <router-link to="/" class="ft-logo" aria-label="Фитнес Точка — на главную"><img :src="img('logo-white.svg')" alt="Фитнес Точка" width="220" height="26" loading="lazy" /></router-link>
        <nav class="ft-nav" aria-label="Разделы сайта">
          <router-link v-for="n in nav" :key="n.to" :to="n.to">{{ n.label }}</router-link>
        </nav>
        <div class="ft-soc">
          <a :href="site.social.telegram" target="_blank" rel="noopener"><SocialIcon name="telegram" />Telegram</a>
          <a :href="site.social.whatsapp" target="_blank" rel="noopener"><SocialIcon name="whatsapp" />WhatsApp</a>
          <a :href="site.social.vk" target="_blank" rel="noopener"><SocialIcon name="vk" />ВКонтакте</a>
          <a :href="site.social.maps" target="_blank" rel="noopener">Яндекс Карты</a>
        </div>
      </div>
      <div class="ft-contacts">
        <span>{{ site.address.locality }}, {{ site.address.street }}</span>
        <span>Рецепция <a :href="`tel:${site.phones.reception.href}`">{{ site.phones.reception.label }}</a></span>
        <span>Продажи <a :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a></span>
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
      </div>
      <div class="legal-line">
        <span data-allow-mismatch="text">© {{ year }} {{ site.name }} · {{ site.legalName }}, ИНН {{ site.inn }}, КПП {{ site.kpp }}</span>
        <router-link to="/privacy">Конфиденциальность</router-link>
        <router-link to="/consent">Согласие на обработку данных</router-link>
        <a :href="`${base}docs/pravila-kluba.pdf`" target="_blank" rel="noopener">Правила клуба</a>
        <a :href="`${base}docs/prilozhenie-k-dogovoru.docx`" target="_blank" rel="noopener">Приложение к договору</a>
      </div>
    </div>
  </footer>
</template>
