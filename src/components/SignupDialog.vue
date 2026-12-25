<script setup>
import { ref, watch, nextTick } from 'vue'
import { days } from '../lib/schedule.js'
import LeadForm from './LeadForm.vue'

/** Запись на конкретное занятие. Нативный dialog: фокус внутри, Escape закрывает, фокус возвращается на кнопку. */
const slot = defineModel({ type: Object, default: null })
const dlg = ref(null)
let downOut = false // закрываем, только если и нажали, и отпустили на фоне: выделение текста в поле не должно закрывать форму
watch(slot, async (v) => {
  await nextTick()
  if (v && !dlg.value.open) dlg.value.showModal()
  else if (!v && dlg.value.open) dlg.value.close()
})
const when = (s) => `${days.find((d) => d.n === s.day).full.toLowerCase()}, ${s.start}–${s.end}`
const note = (s) => `Занятие: ${s.title}\nКогда: ${when(s)}\nТренер: ${s.trainer}${s.hall ? `\nЗал: ${s.hall}` : ''}`
</script>

<template>
  <dialog ref="dlg" class="sheet" aria-labelledby="signup-title" @close="slot = null" @pointerdown="downOut = $event.target === dlg" @click.self="downOut && (slot = null)">
    <div v-if="slot" class="sheet__in">
      <button class="sheet__x" type="button" aria-label="Закрыть" @click="slot = null">×</button>
      <h2 id="signup-title">Запись на занятие</h2>
      <LeadForm source="Расписание" :note="note(slot)" text="Оставьте номер — согласуем запись." button="Записаться" />
    </div>
  </dialog>
</template>

<style>
html:has(.sheet[open]) { overflow: hidden; }
.sheet { width: min(520px, 100%); max-width: none; max-height: min(100dvh, 860px); margin: auto; padding: 0; border: 1px solid var(--line); border-radius: var(--r-md); background: var(--c-surface); color: var(--c-text); overflow-y: auto; overscroll-behavior: contain; }
.sheet::backdrop { background: rgba(0, 0, 0, 0.72); }
.sheet__in { position: relative; padding: clamp(20px, 5vw, 36px); }
.sheet h2 { font-size: clamp(1.6rem, 6vw, 2.2rem); margin: 0 52px 12px 0; }
.sheet__x { position: absolute; top: 12px; right: 12px; width: var(--tap); height: var(--tap); border: 0; border-radius: 50%; background: rgba(255, 255, 255, 0.08); font-size: 1.6rem; line-height: 1; }
.sheet__x:hover { background: rgba(255, 255, 255, 0.16); }
@media (max-width: 640px) { .sheet { margin-bottom: 0; border-radius: var(--r-md) var(--r-md) 0 0; border-inline: 0; border-bottom: 0; max-height: 94dvh; } .sheet__in { padding-bottom: max(20px, env(safe-area-inset-bottom)); } }
@media (prefers-reduced-motion: no-preference) { .sheet[open] { animation: sheet 0.35s var(--ease); } @keyframes sheet { from { transform: translateY(40px); opacity: 0; } } }
</style>
