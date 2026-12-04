<script setup>
import { useAppUpdate } from '../composables/useAppUpdate.js'
const { updateAvailable, refreshApp, dismissUpdate } = useAppUpdate()
</script>

<template>
  <Transition name="upd">
    <div v-if="updateAvailable" class="update-banner" role="status">
      <span>Доступна новая версия сайта</span>
      <div>
        <button type="button" class="btn btn--sm" @click="refreshApp">Обновить</button>
        <button type="button" class="btn btn--ghost btn--sm" @click="dismissUpdate">Не сейчас</button>
      </div>
    </div>
  </Transition>
</template>

<style>
.update-banner { position: fixed; z-index: 120; left: 50%; transform: translateX(-50%); bottom: 96px; width: min(560px, calc(100% - 24px)); display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 12px 14px 12px 18px; border-radius: 18px; background: rgba(20, 20, 24, 0.92); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); border: 1px solid rgba(253, 0, 46, 0.55); box-shadow: 0 16px 50px -10px rgba(0, 0, 0, 0.7); font-size: 0.9rem; font-weight: 600; }
.update-banner div { display: flex; gap: 8px; }
.upd-enter-active, .upd-leave-active { transition: opacity 0.35s, transform 0.45s var(--ease); }
.upd-enter-from, .upd-leave-to { opacity: 0; transform: translate(-50%, 20px); }
@media (min-width: 900px) { .update-banner { bottom: 24px; } }
</style>
