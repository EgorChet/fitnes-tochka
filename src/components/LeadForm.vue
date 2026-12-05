<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '../data/site.js'
import { goal, attribution, attributionLine } from '../lib/analytics.js'

const router = useRouter()

const props = defineProps({
  source: { type: String, default: 'Сайт' },
  title: { type: String, default: '' },
  text: { type: String, default: '' },
  button: { type: String, default: 'Записаться' },
  withMessage: { type: Boolean, default: false },
  note: { type: String, default: '' },
})

const name = ref('')
const phone = ref('')
const message = ref('')
const agree = ref(false)
const state = ref('idle') // idle | sending | ok | error

const waText = () =>
  encodeURIComponent(
    `Здравствуйте! Заявка с сайта (${props.source}).\nИмя: ${name.value}\nТелефон: ${phone.value}` +
      (props.note ? `\n${props.note}` : '') +
      (message.value ? `\nСообщение: ${message.value}` : '') +
      (attributionLine() ? `\n(${attributionLine()})` : ''),
  )

async function submit() {
  if (!agree.value || !name.value.trim() || phone.value.replace(/\D/g, '').length < 10) {
    state.value = 'error'
    return
  }
  state.value = 'sending'
  if (site.formEndpoint) {
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.value, phone: phone.value, message: message.value, source: props.source, note: props.note, page: location.href, attribution: attribution() }),
      })
      if (!res.ok) throw new Error(String(res.status))
      state.value = 'ok'
      name.value = phone.value = message.value = ''
      done()
    } catch {
      state.value = 'error'
    }
    return
  }
  // Без сервера заявка уходит в WhatsApp клуба с уже заполненным текстом
  window.open(`https://wa.me/${site.whatsappPhone}?text=${waText()}`, '_blank', 'noopener')
  state.value = 'ok'
  done()
}

// успешная заявка → цель и страница «Спасибо»
function done() {
  goal('lead_form', { source: props.source })
  router.push({ path: '/thanks', query: { from: props.source } })
}
</script>

<template>
  <form class="form" novalidate @submit.prevent="submit">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="text" class="muted">{{ text }}</p>
    <div class="field">
      <label :for="`n-${source}`">Имя</label>
      <input :id="`n-${source}`" v-model="name" class="input" type="text" autocomplete="name" placeholder="Как к вам обращаться" required />
    </div>
    <div class="field">
      <label :for="`p-${source}`">Телефон</label>
      <input :id="`p-${source}`" v-model="phone" class="input" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7 ___ ___ __ __" required />
    </div>
    <div v-if="withMessage" class="field">
      <label :for="`m-${source}`">Сообщение</label>
      <textarea :id="`m-${source}`" v-model="message" class="input" placeholder="Чем можем помочь?" />
    </div>
    <label class="consent">
      <input v-model="agree" type="checkbox" required />
      <span>Нажимая кнопку, вы даёте <router-link to="/consent">согласие на обработку персональных данных</router-link> и соглашаетесь с <router-link to="/privacy">политикой конфиденциальности</router-link>.</span>
    </label>
    <button class="btn" type="submit" :disabled="state === 'sending'">{{ button }}</button>
    <p v-if="state === 'ok'" class="form-note form-note--ok">
      {{ site.formEndpoint ? 'Спасибо! Мы свяжемся с вами в ближайшее время.' : 'Открыли WhatsApp клуба с вашей заявкой — отправьте сообщение, и мы ответим.' }}
    </p>
    <p v-if="state === 'error'" class="form-note form-note--err">
      Проверьте имя, телефон и согласие на обработку данных — или позвоните нам: <a :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>.
    </p>
  </form>
</template>
