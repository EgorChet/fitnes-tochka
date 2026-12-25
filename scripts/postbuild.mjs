// После сборки: sitemap.xml, robots.txt, 404.html для GitHub Pages
import { readFileSync, writeFileSync, copyFileSync, existsSync } from 'node:fs'
import { readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const SITE = (process.env.VITE_SITE_URL || 'https://fitnes-tochka.ru').replace(/\/$/, '')
const PROD = new URL(SITE).hostname === 'fitnes-tochka.ru'
const dist = 'dist'

// Все страницы = папки с index.html (кроме служебных)
const skip = new Set(['checkout', 'payment', 'thanks', '404'])
const routes = []
function walk(dir, rel = '') {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f)
    if (!statSync(p).isDirectory() || f === 'assets' || f === 'img') continue
    if (existsSync(join(p, 'index.html')) && !skip.has(f) && !rel.startsWith('/payment')) routes.push(`${rel}/${f}/`)
    walk(p, `${rel}/${f}`)
  }
}
walk(dist)
routes.unshift('/')

const today = new Date().toISOString().slice(0, 10)
const prio = (r) => (r === '/' ? '1.0' : ['/cards/', '/schedule/', '/contacts/'].includes(r) ? '0.9' : r.split('/').length > 3 ? '0.5' : '0.7')
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
  .map((r) => `  <url><loc>${SITE}${r}</loc><lastmod>${today}</lastmod><priority>${prio(r)}</priority></url>`)
  .join('\n')}\n</urlset>\n`
writeFileSync(join(dist, 'sitemap.xml'), xml)

// На тестовом адресе (github.io) индексацию закрываем, на боевом домене открываем
writeFileSync(
  join(dist, 'robots.txt'),
  PROD
    ? `User-agent: *\nAllow: /\nDisallow: /checkout/\nDisallow: /payment/\nDisallow: /thanks/\n\nSitemap: ${SITE}/sitemap.xml\n`
    : `User-agent: *\nDisallow: /\n`,
)

// 404 для GitHub Pages
if (existsSync(join(dist, '404', 'index.html'))) copyFileSync(join(dist, '404', 'index.html'), join(dist, '404.html'))
else if (existsSync(join(dist, 'index.html'))) copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))

if (process.env.CNAME) writeFileSync(join(dist, 'CNAME'), process.env.CNAME + '\n')
writeFileSync(join(dist, '.nojekyll'), '')
console.log(`sitemap: ${routes.length} pages, robots: ${PROD ? 'open' : 'closed (staging)'}`)
await import('./seo-extras.mjs')
