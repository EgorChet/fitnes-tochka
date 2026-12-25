<script setup>
import { ref, computed, useId, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { site } from '../data/site.js'
import { goal, attribution, attributionLine } from '../lib/analytics.js'
import { lastLead, validPhone, shortMobile, prettyPhone, focusInvalid } from '../lib/lead.js'
import { draft } from '../lib/draft.js'
import { showFocused } from '../lib/scroll.js'

const router = useRouter()

const props = defineProps({
  source: { type: String, default: 'Сайт' },
  title: { type: String, default: '' },
  text: { type: String, default: '' },
  button: { type: String, default: 'Записаться' },
  withMessage: { type: Boolean, default: false },
  note: { type: String, default: '' },
})

const name = ref(draft.name)
const phone = ref(draft.phone)
watchEffect(() => { draft.name = name.value; draft.phone = phone.value })
const message = ref('')
const agree = ref(false)
const state = ref('idle') // idle | sending | ok | error
const form = ref(null)
const uid = useId()
const tried = ref(false)
const err = computed(() => !tried.value ? {} : {
  name: name.value.trim() ? '' : 'Напишите, как к вам обращаться',
  phone: validPhone(phone.value) ? '' : shortMobile(phone.value) ? 'Проверьте номер: похоже, не хватает одной цифры' : 'Укажите телефон — не меньше 10 цифр',
  agree: agree.value ? '' : 'Нужно согласие на обработку данных',
})

const leadText = () =>
  `Здравствуйте! Заявка с сайта (${props.source}).\nИмя: ${name.value}\nТелефон: ${phone.value}` +
  (props.note && props.note !== props.source ? `\n${props.note}` : '') +
  (message.value ? `\nСообщение: ${message.value}` : '') +
  (attributionLine() ? `\n${attributionLine()}` : '')

async function submit() {
  tried.value = true
  if (err.value.name || err.value.phone || err.value.agree) {
    state.value = 'idle'
    return focusInvalid(form.value).then(showFocused)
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
  const text = leadText()
  const href = `https://wa.me/${site.whatsappPhone}?text=${encodeURIComponent(text)}`
  lastLead.value = { text, href }
  window.open(href, '_blank', 'noopener')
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
  <form ref="form" class="form" novalidate @submit.prevent="submit">
    <h2 v-if="title">{{ title }}</h2>
    <p v-if="text" class="muted">{{ text }}</p>
    <p v-if="note" class="form-ctx">{{ note }}</p>
    <div class="field">
      <label :for="`n-${uid}`">Имя</label>
      <input :id="`n-${uid}`" v-model="name" class="input" type="text" autocomplete="name" placeholder="Как к вам обращаться" required :aria-invalid="!!err.name" :aria-describedby="err.name ? `ne-${uid}` : undefined" />
      <em v-if="err.name" :id="`ne-${uid}`" class="field-err">{{ err.name }}</em>
    </div>
    <div class="field">
      <label :for="`p-${uid}`">Телефон</label>
      <input :id="`p-${uid}`" v-model="phone" class="input" type="tel" autocomplete="tel" inputmode="tel" placeholder="+7 (___) ___-__-__" required :aria-invalid="!!err.phone" :aria-describedby="err.phone ? `pe-${uid}` : undefined" @blur="phone = prettyPhone(phone)" />
      <em v-if="err.phone" :id="`pe-${uid}`" class="field-err">{{ err.phone }}</em>
    </div>
    <div v-if="withMessage" class="field">
      <label :for="`m-${uid}`">Сообщение</label>
      <textarea :id="`m-${uid}`" v-model="message" class="input" placeholder="Чем можем помочь?" />
    </div>
    <label class="consent">
      <input v-model="agree" type="checkbox" required :aria-invalid="!!err.agree" />
      <span>Нажимая кнопку, вы даёте <router-link to="/consent" target="_blank">согласие на обработку персональных данных</router-link> и соглашаетесь с <router-link to="/privacy" target="_blank">политикой конфиденциальности</router-link>.<em v-if="err.agree" class="field-err">{{ err.agree }}</em></span>
    </label>
    <button class="btn" type="submit" :disabled="state === 'sending'">{{ button }}</button>
    <p v-if="!site.formEndpoint" class="form-hint">Откроется WhatsApp с готовым сообщением, останется его отправить.</p>
    <p v-if="state === 'error'" class="form-note form-note--err" role="alert">
      Не получилось отправить. Попробуйте ещё раз или позвоните нам: <a :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a>.
    </p>
  </form>
</template>
