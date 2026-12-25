<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import SocialIcon from '../components/SocialIcon.vue'
import { useSeo, organizationLd } from '../composables/useSeo.js'
import { site } from '../data/site.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'

useSeo({
  title: 'Контакты и как добраться',
  description: 'Фитнес-клуб «Фитнес Точка»: Москва, ул. Салтыковская, 8 (Косино, Новокосино). Рецепция +7 495 542 62 00, отдел продаж +7 495 120 33 27. Запишитесь на бесплатное пробное занятие.',
  path: '/contacts',
  crumbs: [{ name: 'Контакты', path: '/contacts' }],
  ld: [organizationLd()],
})

// С какого предложения пришли: менеджер видит это в сообщении. Читаем после загрузки, пререндер адреса с параметром не знает
const route = useRoute()
const ready = ref(false)
onMounted(() => { ready.value = true })
const note = computed(() => (ready.value && route.query.topic === 'trade-in' ? 'Обмен карты другого клуба (трейд-ин)' : ''))
</script>

<template>
  <PageHero image="gym-bench.webp" eyebrow="Контакты" lead="Приходите знакомиться с клубом — или напишите нам в удобный мессенджер." :crumbs="[{ name: 'Контакты', path: '/contacts' }]">
    <template #title>Мы <em>ждём вас</em></template>
  </PageHero>
  <section class="section" style="padding-top:0">
    <div class="container contact-grid">
      <div class="contact-list">
        <div class="contact-item"><small>Адрес</small><b>{{ site.address.locality }}, {{ site.address.street }}</b><a :href="site.social.maps" target="_blank" rel="noopener" class="link-arrow" style="font-size:1rem">Построить маршрут на Яндекс Картах</a></div>
        <div class="contact-item"><small>Рецепция</small><a :href="`tel:${site.phones.reception.href}`">{{ site.phones.reception.label }}</a></div>
        <div class="contact-item"><small>Отдел продаж</small><a :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a></div>
        <div class="contact-item"><small>Email</small><a :href="`mailto:${site.email}`">{{ site.email }}</a></div>
        <div class="socials">
          <a class="btn btn--ghost btn--sm" :href="site.social.telegram" target="_blank" rel="noopener"><SocialIcon name="telegram" />Telegram</a>
          <a class="btn btn--ghost btn--sm" :href="site.social.whatsapp" target="_blank" rel="noopener"><SocialIcon name="whatsapp" />WhatsApp</a>
          <a class="btn btn--ghost btn--sm" :href="site.social.vk" target="_blank" rel="noopener"><SocialIcon name="vk" />ВКонтакте</a>
        </div>
      </div>
      <div id="trial" tabindex="-1" class="lead">
        <LeadForm source="Контакты" :note="note" title="Две пробные тренировки за 0 ₽" text="Одна — самостоятельно, вторая — с тренером на ваш выбор. Оставьте номер, согласуем время." with-message />
      </div>
    </div>
  </section>
</template>
