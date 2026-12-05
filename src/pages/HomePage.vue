<script setup>
import NewsVisual from '../components/NewsVisual.vue'
import { ref, onMounted } from 'vue'
import { useHead } from '@unhead/vue'
import { useSeo, organizationLd } from '../composables/useSeo.js'
import { site, img, imgSet } from '../data/site.js'
import { zones, news, tradeIn } from '../data/content.js'
import LeadForm from '../components/LeadForm.vue'
import CtaBand from '../components/CtaBand.vue'
import ReviewsSection from '../components/ReviewsSection.vue'
import VideoShowcase from '../components/VideoShowcase.vue'
import CountUp from '../components/CountUp.vue'
import coaches from '../data/coaches.json'

useHead({ link: [{ rel: 'preload', as: 'image', href: img('gym-hero-lite.webp'), imagesrcset: `${img('gym-hero-lite-m.webp')} 800w, ${img('gym-hero-lite.webp')} 1100w`, imagesizes: '100vw', fetchpriority: 'high' }] })
useSeo({
  title: 'Фитнес-клуб в Косино и Новокосино — Фитнес Точка',
  description: 'Фитнес-клуб «Фитнес Точка» в Косино и Новокосино (Москва, ул. Салтыковская, 8): 90+ тренажёров, 30+ групповых программ, детский клуб, SPA. Две пробные тренировки за 0 ₽.',
  path: '/',
  ld: [organizationLd()],
})

const marquee = ['Тренажёрный зал', 'Групповые программы', 'Детский клуб', 'Сауна и хаммам', 'Бойцовский клуб', 'Сайкл', 'Пилатес', 'Персональные тренировки']
const base = import.meta.env.BASE_URL
// Видео подбираем на клиенте: на телефоне — вертикальная версия, иначе — горизонтальная.
// Без JS и в пререндере видео не грузится, показывается постер.
const heroSrc = ref(undefined)
const heroPoster = img('gym-hero-lite-m.webp')
onMounted(() => {
  const mobile = window.matchMedia('(max-width: 899px)').matches
  const src = `${base}video/${mobile ? 'hero-mobile' : 'hero'}.mp4`
  // Видео не отнимает канал у текста и картинок: на телефоне стартует после первого касания/прокрутки (или через 8 с),
  // на компьютере — после загрузки страницы. Экономия трафика и быстрый первый экран.
  const saveData = navigator.connection && navigator.connection.saveData
  if (saveData) return
  let started = false
  const start = () => { if (!started) { started = true; heroSrc.value = src } }
  const arm = () => {
    if (!mobile) return setTimeout(start, 300)
    const evs = ['touchstart', 'scroll', 'pointerdown']
    evs.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }))
    setTimeout(start, 8000)
  }
  if (document.readyState === 'complete') arm()
  else window.addEventListener('load', arm, { once: true })
})
const latest = news.slice(0, 3)
const gallery = ['gym-hero', 'gym-cardio-2', 'gym-rack', 'gym-bench', 'gym-treadmills', 'gym-machines'].map((n) => ({ src: img(`${n}.webp`), set: imgSet(`${n}.webp`) }))
</script>

<template>
  <section class="hero">
    <div class="hero__bg"><video class="hero__video" :src="heroSrc" :poster="heroPoster" autoplay muted loop playsinline preload="auto" aria-hidden="true" /><img :src="img('gym-hero-lite.webp')" :srcset="`${img('gym-hero-lite-m.webp')} 800w, ${img('gym-hero-lite.webp')} 1100w`" sizes="100vw" alt="Тренажёрный зал фитнес-клуба «Фитнес Точка»" width="1600" height="1067" fetchpriority="high" /></div>
    <div class="container hero__inner">
      <div>
        <span class="eyebrow">Фитнес-клуб · Косино · Новокосино</span>
        <h1>Меняй себя вместе с <em>Фитнес Точкой</em></h1>
        <p class="hero__lead">Современный зал с панорамными окнами, 30+ групповых программ, детский клуб и SPA. Приходите на две пробные тренировки за 0 ₽ — самостоятельно и с тренером.</p>
        <div class="hero__cta">
          <router-link class="btn" to="/contacts#trial">Записаться на пробное</router-link>
          <router-link class="btn btn--ghost" to="/schedule">Смотреть расписание</router-link>
        </div>
      </div>
    </div>
    <router-link class="badge" to="/contacts#trial" aria-label="Две пробные тренировки за 0 рублей">
      <b>0 ₽</b>
    </router-link>
  </section>


  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <span v-for="(m, i) in [...marquee, ...marquee]" :key="i">{{ m }}</span>
    </div>
  </div>

  <section class="stats-band">
    <div class="container stats-band__grid">
      <div v-for="s in site.stats" :key="s.label" class="big-stat"><b><CountUp :to="s.to" :suffix="s.suffix" /></b><span>{{ s.label }}</span></div>
      <div class="big-stat"><b><CountUp :to="coaches.length" /></b><span>тренеров в команде</span></div>
    </div>
  </section>

  <section class="section section--light">
    <div class="container">
      <div class="section-head">
        <div><span class="eyebrow">Программы</span><h2>Больше, <em>чем фитнес</em></h2></div>
        <p>Всё для тренировок в одном месте — от силовых зон до сауны и детских секций.</p>
      </div>
      <div class="bento">
        <router-link v-for="(z, i) in zones" :key="z.id" v-reveal="i * 80" class="tile" :to="z.id === 'kids' ? '/kids' : z.id === 'spa' ? '/spa' : z.id === 'group' ? '/programs' : '/about'">
          <img :src="img(z.img)" :srcset="imgSet(z.img)" sizes="(max-width: 720px) 92vw, 560px" :alt="z.title" loading="lazy" width="900" height="600" />
          <div class="tile__body"><h3>{{ z.title }}</h3><p>{{ z.text }}</p></div>
        </router-link>
      </div>
    </div>
  </section>

  <VideoShowcase />

  <section class="section section--light">
    <div class="container split">
      <div v-reveal>
        <span class="eyebrow">О нас</span>
        <h2>Вместе <em>лучше</em></h2>
        <p style="margin-top:22px">Фитнес Точка — место, где собираются люди, которые следят за здоровьем и физической формой. Мы предлагаем широкий выбор программ, индивидуальный подход к каждому клиенту, помогаем выстроить рацион и создать эффективную программу тренировок.</p>
        <p>Мы заботимся не только о физическом состоянии, но и о психологическом комфорте. Уютная атмосфера и дружелюбный персонал сделают время в клубе приятным и полезным.</p>
        <router-link class="link-arrow" to="/about">Подробнее о клубе</router-link>
      </div>
      <div v-reveal="120" class="split__media"><img :src="img('zone-group.webp')" :srcset="imgSet('zone-group.webp')" sizes="(max-width: 720px) 92vw, 560px" alt="Групповая тренировка в клубе" loading="lazy" width="900" height="720" /></div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="eyebrow">Галерея</span><h2>Здоровая <em>атмосфера</em></h2></div></div>
      <div class="gallery">
        <img v-for="(g, i) in gallery" :key="g.src" v-reveal="i * 60" :src="g.src" :srcset="g.set" sizes="(max-width: 720px) 46vw, 380px" alt="Интерьер клуба «Фитнес Точка»" loading="lazy" decoding="async" width="800" height="600" />
      </div>
    </div>
  </section>

  <section class="section section--red">
    <div class="container split split--reverse">
      <div v-reveal class="split__media" style="aspect-ratio:auto"><img :src="img('tradein.webp')" :srcset="imgSet('tradein.webp')" sizes="(max-width: 720px) 92vw, 560px" alt="Трейд-ин клубной карты" loading="lazy" width="900" height="500" /></div>
      <div v-reveal="120">
        <span class="eyebrow">Трейд-ин</span>
        <h2>Обменяем карту <em>другого клуба</em></h2>
        <p style="margin-top:20px">{{ tradeIn.text }}</p>
        <router-link class="btn" to="/contacts#trial">Обменять карту</router-link>
      </div>
    </div>
  </section>

  <section class="section section--light">
    <div class="container">
      <div class="section-head">
        <div><span class="eyebrow">Спецпредложения</span><h2>Новости <em>и акции</em></h2></div>
        <router-link class="link-arrow" to="/news">Все новости</router-link>
      </div>
      <div class="grid">
        <router-link v-for="(n, i) in latest" :key="n.slug" v-reveal="i * 80" class="card" :to="`/news/${n.slug}`">
          <div class="card__media"><NewsVisual :post="n" /></div>
          <div class="card__body"><span class="chip">{{ n.tag }}</span><h3>{{ n.title }}</h3><span class="link-arrow">Подробнее</span></div>
        </router-link>
      </div>
    </div>
  </section>

  <ReviewsSection />

  <section class="section">
    <div class="container">
      <div class="split">
        <div v-reveal>
          <span class="eyebrow">Начните сейчас</span>
          <h2>Сделайте шаг <em>вперёд</em></h2>
          <ul class="checks"><li>Современное оборудование</li><li>Профессиональные тренеры</li><li>Широкий выбор занятий</li><li>Комфортные условия</li></ul>
        </div>
        <div v-reveal="120" class="lead">
          <LeadForm source="Главная" title="Бесплатный тест-драйв" text="Познакомьтесь с клубом на пробном занятии." />
        </div>
      </div>
    </div>
  </section>

  <CtaBand />
</template>
