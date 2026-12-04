import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync } from 'node:fs'

const coaches = JSON.parse(readFileSync('./src/data/coaches.json', 'utf8'))
// slug-и новостей берём из content.js простым разбором, чтобы не тянуть import.meta в конфиг
const newsSlugs = [...readFileSync('./src/data/content.js', 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1])

// BASE_PATH — путь, с которого раздаётся сайт ('/' для своего домена,
// '/<repo>/' для GitHub Pages без домена). Задаётся в CI.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [vue()],
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    dirStyle: 'nested',
    crittersOptions: false,
    includedRoutes(paths) {
      const fixed = paths.filter((p) => !p.includes(':') && !p.includes('*'))
      return [...fixed, ...coaches.map((c) => `/coaches/${c.slug}`), ...newsSlugs.map((s) => `/news/${s}`)]
    },
  },
})
