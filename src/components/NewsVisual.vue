<script setup>
import { img, imgSet } from '../data/site.js'
defineProps({ post: { type: Object, required: true }, big: Boolean })
</script>

<template>
  <div class="nv" :class="{ 'nv--big': big, 'nv--promo': post.tag === 'Акция' }">
    <img class="nv__img" :src="img(post.visual.photo)" :srcset="imgSet(post.visual.photo)" sizes="(max-width: 720px) 92vw, 560px" :style="{ objectPosition: post.visual.pos || 'center' }" :alt="post.title" loading="lazy" width="1280" height="960" />
    <div class="nv__body">
      <span class="nv__tag">{{ post.tag }}</span>
      <b class="nv__big">{{ post.visual.big }}</b>
      <span class="nv__sub">{{ post.visual.sub }}</span>
    </div>
  </div>
</template>

<style>
.nv { container-type: inline-size; position: relative; width: 100%; height: 100%; min-height: 220px; display: flex; align-items: flex-end; isolation: isolate; overflow: hidden; }
.nv__img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; transition: transform 0.8s var(--ease); }
.nv::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(10, 10, 12, 0.25) 0%, rgba(10, 10, 12, 0.5) 45%, rgba(10, 10, 12, 0.92) 100%); }
.nv--promo::before { background: radial-gradient(420px 260px at 0 100%, rgba(253, 0, 46, 0.55), transparent 70%), linear-gradient(180deg, rgba(10, 10, 12, 0.25) 0%, rgba(10, 10, 12, 0.5) 45%, rgba(10, 10, 12, 0.92) 100%); }
.card:hover .nv__img { transform: scale(1.05); }
.nv__body { padding: 18px 20px 20px; display: grid; gap: 6px; }
.nv__tag { justify-self: start; font-size: var(--fs-2xs); font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #fff; padding: 5px 11px; border-radius: 999px; background: rgba(0, 0, 0, 0.45); border: 1px solid rgba(255, 255, 255, 0.2); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.nv--promo .nv__tag { background: var(--c-brand-strong); border-color: transparent; }
.nv__big { font-family: var(--font-display); font-weight: 600; font-size: clamp(1.8rem, 15cqw, 3.4rem); line-height: 1; color: #fff; text-shadow: 0 4px 24px rgba(0, 0, 0, 0.5); }
.nv__sub { font-size: 0.9rem; color: rgba(255, 255, 255, 0.85); line-height: 1.35; max-width: 30ch; }
.nv--big { min-height: 300px; }
.nv--big .nv__body { padding: clamp(20px, 5vw, 40px); gap: 10px; }
.nv--big .nv__big { font-size: clamp(2.2rem, 14cqw, 5.2rem); }
.nv--big .nv__sub { font-size: clamp(1rem, 2.4vw, 1.2rem); }
</style>
