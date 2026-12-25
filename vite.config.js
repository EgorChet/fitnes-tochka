import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'

const coaches = JSON.parse(readFileSync('./src/data/coaches.json', 'utf8'))
// slug-и новостей берём из content.js простым разбором, чтобы не тянуть import.meta в конфиг
const newsSlugs = [...readFileSync('./src/data/content.js', 'utf8').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1])

// ID сборки: SHA коммита в CI, иначе время. Сайт сверяет его с version.json на сервере
// и предлагает обновиться, если выложена новая версия.
process.env.APP_BUILD_ID ||= process.env.GITHUB_SHA?.slice(0, 12) || String(Date.now())
const buildId = process.env.APP_BUILD_ID

// BASE_PATH — путь, с которого раздаётся сайт ('/' для своего домена,
// '/<repo>/' для GitHub Pages без домена). Задаётся в CI.
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  define: { __APP_BUILD_ID__: JSON.stringify(buildId) },
  plugins: [
    // HYDRATION_DETAILS=1 — подробности о расхождениях разметки в консоли, для проверки
    vue({ features: { prodHydrationMismatchDetails: !!process.env.HYDRATION_DETAILS } }),
    {
      name: 'app-build-version',
      closeBundle() {
        mkdirSync('dist', { recursive: true })
        writeFileSync('dist/version.json', JSON.stringify({ build: buildId }) + '\n')
      },
    },
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'none', // сжатие HTML съедало пробелы, и Vue видел расхождение с готовой разметкой
    dirStyle: 'nested',
    crittersOptions: false,
    includedRoutes(paths) {
      const fixed = paths.filter((p) => !p.includes(':') && !p.includes('*'))
      return [...fixed, '/404', ...coaches.map((c) => `/coaches/${c.slug}`), ...newsSlugs.map((s) => `/news/${s}`)]
    },
  },
})
