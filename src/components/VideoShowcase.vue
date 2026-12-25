<script setup>
import { ref } from 'vue'
import { site } from '../data/site.js'

const base = import.meta.env.BASE_URL
const v = ref(null)
const playing = ref(false)
const broken = ref(false)
// Ролик весит 28 МБ, качество не снижаем, поэтому качаем его только по нажатию: до этого показан постер
const play = () => {
  const el = v.value
  if (!el.getAttribute('src')) el.src = `${base}video/fitnes-tochka.mp4`
  playing.value = true
  broken.value = false
  el.focus({ preventScroll: true })
  el.play().catch(() => { /* автозапуск запрещён или сеть: у видео остаются свои кнопки */ })
}
// ролик не загрузился: возвращаем постер с кнопкой, чтобы можно было нажать ещё раз
const failed = () => {
  if (!v.value?.getAttribute('src')) return
  v.value.removeAttribute('src')
  playing.value = false
  broken.value = true
}
</script>

<template>
  <section class="vshow">
    <span class="vshow__word" aria-hidden="true">ТОЧКА</span>
    <div class="container vshow__grid">
      <div v-reveal class="vshow__text">
        <span class="eyebrow">Видео о клубе</span>
        <h2>Загляни <em>внутрь</em> клуба</h2>
        <p>Залы, студии и атмосфера «Фитнес Точки» — за 40 секунд. А потом приходите на две пробные тренировки.</p>
        <ul class="vshow__facts">
          <li v-for="s in site.stats" :key="s.label"><b>{{ s.to.toLocaleString('ru-RU') }}{{ s.suffix }}</b><span>{{ s.label }}</span></li>
        </ul>
        <router-link class="btn" to="/contacts#trial">Записаться на пробное</router-link>
      </div>
      <div v-reveal="120" class="vshow__stage" :class="{ 'is-playing': playing }">
        <div class="vshow__phone" :class="{ 'is-playing': playing }">
          <video ref="v" :poster="`${base}video/poster.webp`" :controls="playing" controlslist="nodownload" playsinline preload="none" :tabindex="playing ? 0 : -1" width="1080" height="1920" @ended="playing = false" @error="failed" />
          <button v-if="!playing" type="button" class="vshow__play" aria-label="Смотреть видео" @click="play"><i /></button>
          <p v-if="broken" class="vshow__err" role="status">Видео не загрузилось. Нажмите ещё раз.</p>
        </div>
        <span class="vshow__chip vshow__chip--a">Тренажёрный зал</span>
        <span class="vshow__chip vshow__chip--b">Групповые студии</span>
        <span class="vshow__chip vshow__chip--c">SPA и детский клуб</span>
      </div>
    </div>
  </section>
</template>

<style>
.vshow { position: relative; overflow: hidden; padding: clamp(56px, 9vw, 120px) 0; background: radial-gradient(800px 500px at 80% 50%, rgba(253, 0, 46, 0.22), transparent 70%), var(--bg-2); border-block: 1px solid var(--line); isolation: isolate; }
.vshow__word { position: absolute; left: -2vw; top: 50%; transform: translateY(-50%); z-index: -1; font-family: var(--font-display); font-weight: 700; font-size: clamp(9rem, 30vw, 30rem); line-height: 0.8; color: transparent; -webkit-text-stroke: 1.5px rgba(255, 255, 255, 0.06); pointer-events: none; }
.vshow__grid { display: grid; grid-template-columns: minmax(0, 1fr); gap: 40px; align-items: center; }
.vshow__text p { color: var(--muted); margin: 20px 0 0; max-width: 480px; }
.vshow__facts { list-style: none; padding: 0; margin: 28px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 18px clamp(12px, 3vw, 32px); }
.vshow__facts li { border-left: 2px solid var(--accent); padding-left: clamp(8px, 2vw, 14px); }
.vshow__facts b { display: block; font-family: var(--font-display); font-weight: 700; font-size: clamp(1.5rem, 5vw, 2.2rem); line-height: 1; white-space: nowrap; }
.vshow__facts span { display: block; margin-top: 6px; color: var(--muted); font-size: var(--fs-2xs); text-transform: uppercase; letter-spacing: 0.1em; }
.vshow__stage { position: relative; display: grid; place-items: center; padding: 8px 0; }
.vshow__phone { position: relative; width: min(100%, 300px); aspect-ratio: 9 / 16; border-radius: 34px; overflow: hidden; background: #000; border: 6px solid #17171b; outline: 1px solid rgba(255, 255, 255, 0.14); box-shadow: 0 40px 90px -20px rgba(253, 0, 46, 0.55), 0 0 0 1px rgba(253, 0, 46, 0.25); }
.vshow__phone video { width: 100%; height: 100%; object-fit: cover; display: block; }
.vshow__phone::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0, 0, 0, 0.15), transparent 30%, rgba(0, 0, 0, 0.45)); pointer-events: none; transition: opacity 0.4s; }
.vshow__phone.is-playing::after { opacity: 0; }
.vshow__play { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; background: none; border: 0; cursor: pointer; }
.vshow__err { position: absolute; z-index: 2; inset: auto 16px 24px; margin: 0; text-align: center; font-size: var(--fs-sm); pointer-events: none; }
.vshow__play i { position: relative; width: 84px; height: 84px; border-radius: 50%; background: var(--accent); box-shadow: 0 10px 40px rgba(253, 0, 46, 0.7); transition: transform 0.3s var(--ease); }
.vshow__play i::before { content: ''; position: absolute; left: 50%; top: 50%; transform: translate(-30%, -50%); border-style: solid; border-width: 14px 0 14px 22px; border-color: transparent transparent transparent #fff; }
.vshow__play i::after { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--accent); animation: vpulse 1.8s ease-out infinite; }
.vshow__play:hover i { transform: scale(1.1); }
@keyframes vpulse { from { transform: scale(1); opacity: 0.9; } to { transform: scale(1.9); opacity: 0; } }
.vshow__chip { position: absolute; z-index: 3; padding: 9px 16px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; letter-spacing: 0.04em; background: rgba(20, 20, 24, 0.85); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border: 1px solid var(--line); white-space: nowrap; animation: vfloat 5s ease-in-out infinite; }
.vshow__chip::before { content: ''; display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--accent); margin-right: 8px; }
/* во время просмотра подписи уходят: одна из них закрывала кнопки плеера */
.vshow__chip { transition: opacity 0.3s, visibility 0s; }
.is-playing .vshow__chip { opacity: 0; visibility: hidden; transition: opacity 0.3s, visibility 0s 0.3s; }
.vshow__chip--a { top: 8%; left: 0; }
.vshow__chip--b { top: 64%; right: 0; animation-delay: -1.6s; }
.vshow__chip--c { bottom: 8%; left: 2%; animation-delay: -3.2s; }
@keyframes vfloat { 50% { transform: translateY(-9px); } }
@media (max-width: 640px) { .vshow__facts span { text-transform: none; letter-spacing: 0; } }
@media (min-width: 900px) {
  .vshow__grid { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 60px; }
  .vshow__phone { width: 340px; }
  .vshow__chip--a { left: 6%; } .vshow__chip--b { right: 4%; } .vshow__chip--c { left: 10%; }
}
@media (prefers-reduced-motion: reduce) { .vshow__chip, .vshow__play i::after { animation: none; } }
</style>
