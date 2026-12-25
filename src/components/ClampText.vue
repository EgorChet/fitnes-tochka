<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

/** Описание в карточке: на телефоне сокращено до трёх строк, кнопка раскрывает остальное. */
defineProps({ text: { type: String, required: true }, label: { type: String, default: '' } })
const p = ref(null)
const long = ref(false)
const open = ref(false)
const measure = () => { if (!open.value && p.value) long.value = p.value.scrollHeight > p.value.clientHeight + 2 }
let ro
onMounted(() => {
  measure()
  if (typeof ResizeObserver === 'undefined') return
  ro = new ResizeObserver(measure)
  ro.observe(p.value)
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <p ref="p" :class="{ 'is-full': open }">{{ text }}</p>
  <div class="card__act"><button v-if="long || open" class="more" type="button" :aria-expanded="open" :aria-label="`${open ? 'Свернуть' : 'Подробнее'}: ${label}`" @click="open = !open">{{ open ? 'Свернуть' : 'Подробнее' }}</button><slot /></div>
</template>

<style>
.card__act { display: flex; flex-wrap: wrap; align-items: center; gap: 0 18px; margin-top: auto; }
.card__act:empty { display: none; }
</style>
