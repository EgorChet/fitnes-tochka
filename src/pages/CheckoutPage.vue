<script setup>
import { goal } from '../lib/analytics.js'
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSeo } from '../composables/useSeo.js'
import { site } from '../data/site.js'
import { cards } from '../data/content.js'
import { rub } from '../lib/format.js'
import { validPhone, shortMobile, validEmail, prettyPhone, focusInvalid } from '../lib/lead.js'
import { showFocused } from '../lib/scroll.js'
import PageHero from '../components/PageHero.vue'
import LeadForm from '../components/LeadForm.vue'

const online = !!site.payments.cloudPaymentsId
useSeo({ title: 'Оформление карты', description: online ? 'Оформление клубной карты «Фитнес Точки» с оплатой банковской картой.' : 'Оформление клубной карты «Фитнес Точки»: оставьте заявку, и менеджер клуба свяжется с вами.', path: '/checkout', noindex: true })

const route = useRoute()
const router = useRouter()
const cardId = ref(cards[1].id)
const name = ref('')
const phone = ref('')
const email = ref('')
const agree = ref(false)
const error = ref('')
const busy = ref(false)
const form = ref(null)
const tried = ref(false)
const err = computed(() => !tried.value ? {} : {
  name: name.value.trim() ? '' : 'Укажите ФИО',
  phone: validPhone(phone.value) ? '' : shortMobile(phone.value) ? 'Проверьте номер: похоже, не хватает одной цифры' : 'Укажите телефон — не меньше 10 цифр',
  email: validEmail(email.value) ? '' : 'Проверьте email — на него придёт чек',
  agree: agree.value ? '' : 'Нужно согласие на обработку данных',
})

onMounted(() => {
  const q = route.query.card
  if (cards.some((c) => c.id === q)) cardId.value = q
})
const card = computed(() => cards.find((c) => c.id === cardId.value))

function loadWidget() {
  return new Promise((resolve, reject) => {
    if (window.cp) return resolve()
    const s = document.createElement('script')
    s.src = 'https://widget.cloudpayments.ru/bundles/cloudpayments.js'
    s.onload = resolve
    s.onerror = () => reject(new Error('widget'))
    document.head.appendChild(s)
  })
}

async function pay() {
  error.value = ''
  tried.value = true
  if (Object.values(err.value).some(Boolean)) return focusInvalid(form.value).then(showFocused)
  goal('checkout_start')
  busy.value = true
  try {
    await loadWidget()
    const c = card.value
    const data = { name: name.value, phone: phone.value, card: c.title }
    const r = site.payments.receipt
    if (r) {
      data.CloudPayments = {
        CustomerReceipt: {
          Items: [{ label: `Клубная карта «${c.title}»`, price: c.price, quantity: 1, amount: c.price, vat: r.vat, method: 4, object: 4 }],
          taxationSystem: r.taxationSystem,
          email: email.value,
          phone: phone.value,
        },
      }
    }
    const widget = new window.cp.CloudPayments({ language: 'ru-RU' })
    widget.pay(
      'charge',
      {
        publicId: site.payments.cloudPaymentsId,
        description: `Клубная карта «${c.title}» — ${site.name}`,
        amount: c.price,
        currency: 'RUB',
        invoiceId: `ft-${Date.now()}`,
        accountId: email.value,
        email: email.value,
        skin: 'modern',
        data,
      },
      {
        onSuccess: () => router.push('/payment/success'),
        onFail: () => router.push('/payment/fail'),
        onComplete: () => (busy.value = false),
      },
    )
  } catch {
    error.value = 'Не удалось открыть форму оплаты. Попробуйте ещё раз или позвоните нам.'
    busy.value = false
  }
}
</script>

<template>
  <PageHero eyebrow="Оформление" :crumbs="[{ name: 'Карты', path: '/cards' }, { name: 'Оформление' }]">
    <template #title>Оформить <em>карту</em></template>
  </PageHero>
  <section class="section" style="padding-top:0">
    <div class="container checkout">
      <div>
        <fieldset style="border:0;padding:0;margin:0 0 28px;display:grid;gap:10px">
          <legend class="visually-hidden">Карта</legend>
          <label v-for="c in cards" :key="c.id" class="choice">
            <input v-model="cardId" type="radio" name="card" :value="c.id" />
            <span><b style="margin:0">{{ c.title }}</b><br /><small class="muted">{{ c.badge }}</small></span>
            <b>{{ rub(c.price) }}</b>
          </label>
        </fieldset>

        <form v-if="online" ref="form" class="form" novalidate @submit.prevent="pay">
          <div class="field"><label for="co-name">ФИО</label><input id="co-name" v-model="name" class="input" autocomplete="name" required :aria-invalid="!!err.name" :aria-describedby="err.name ? 'ce-name' : undefined" /><em v-if="err.name" id="ce-name" class="field-err">{{ err.name }}</em></div>
          <div class="field"><label for="co-phone">Телефон</label><input id="co-phone" v-model="phone" class="input" type="tel" autocomplete="tel" required :aria-invalid="!!err.phone" :aria-describedby="err.phone ? 'ce-phone' : undefined" @blur="phone = prettyPhone(phone)" /><em v-if="err.phone" id="ce-phone" class="field-err">{{ err.phone }}</em></div>
          <div class="field"><label for="co-email">Email (на него придёт чек)</label><input id="co-email" v-model="email" class="input" type="email" autocomplete="email" required :aria-invalid="!!err.email" :aria-describedby="err.email ? 'ce-email' : undefined" /><em v-if="err.email" id="ce-email" class="field-err">{{ err.email }}</em></div>
          <label class="consent"><input v-model="agree" type="checkbox" :aria-invalid="!!err.agree" /><span>Я согласен(на) на <router-link to="/consent" target="_blank">обработку персональных данных</router-link> и принимаю <router-link to="/privacy" target="_blank">политику конфиденциальности</router-link>.<em v-if="err.agree" class="field-err">{{ err.agree }}</em></span></label>
          <button class="btn" type="submit" :disabled="busy">Оплатить {{ rub(card.price) }}</button>
          <p v-if="error" class="form-note form-note--err" role="alert">{{ error }}</p>
          <p class="muted" style="font-size:0.85rem">Оплата банковской картой через платёжный сервис CloudPayments. Данные карты вводятся на защищённой странице сервиса и нам не передаются.</p>
        </form>

        <div v-else class="lead">
          <LeadForm source="Оформление карты" :note="`Хочу оформить карту «${card.title}» (${rub(card.price)})`" title="Оформим карту по заявке" text="Оставьте номер — менеджер свяжется с вами, ответит на вопросы и оформит карту." button="Оставить заявку" />
        </div>
      </div>

      <aside class="summary">
        <h3>Ваш заказ</h3>
        <div class="row"><span>Клубная карта «{{ card.title }}»</span><b>{{ rub(card.price) }}</b></div>
        <div class="row"><span>Срок</span><span>12 месяцев</span></div>
        <div class="row" style="border:0"><span>Итого</span><span class="total">{{ rub(card.price) }}</span></div>
        <p class="muted" style="font-size:0.88rem;margin:0">Вопросы по оплате: <a :href="`tel:${site.phones.sales.href}`">{{ site.phones.sales.label }}</a></p>
      </aside>
    </div>
  </section>
</template>
