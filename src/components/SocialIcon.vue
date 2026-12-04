<script setup>
import { icons } from '../data/icons.js'
defineProps({ name: { type: String, required: true } })
</script>

<template>
  <svg class="soc-ico" :class="`soc-ico--${name}`" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path :d="icons[name]" fill="currentColor" /></svg>
</template>

<style>
.soc-ico { flex: none; vertical-align: -3px; margin-right: 8px; }
.soc-ico--telegram { color: #2aabee; }
.soc-ico--whatsapp { color: #25d366; }
.soc-ico--vk { color: #4c9bff; }
a:has(> .soc-ico) { display: inline-flex; align-items: center; }
</style>
