import { useHead } from '@unhead/vue'
import { SITE_URL, site } from '../data/site.js'

const abs = (path) => `${SITE_URL}${path === '/' ? '/' : path.replace(/\/?$/, '/')}`

export function organizationLd() {
  const a = site.address
  const ld = {
    '@context': 'https://schema.org',
    '@type': ['HealthClub', 'SportsActivityLocation'],
    '@id': `${SITE_URL}/#club`,
    name: site.name,
    legalName: site.legalName,
    description: `${site.tagline}: тренажёрный зал, групповые программы, детский клуб, SPA.`,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/img/logo-icon.webp`,
    image: [`${SITE_URL}/img/og-cover.webp`, `${SITE_URL}/img/gym-hero.webp`],
    telephone: site.phones.reception.href,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    areaServed: ['Косино', 'Новокосино', 'Москва'],
    hasMap: site.social.maps,
    sameAs: [site.social.telegram, site.social.vk],
    taxID: site.inn,
  }
  if (site.geo) ld.geo = { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng }
  if (site.openingHours) ld.openingHours = site.openingHours
  return ld
}

export function useSeo({ title, description, path = '/', image = 'og-cover.webp', noindex = false, crumbs = [], ld = [], type = 'website' }) {
  const fullTitle = path === '/' ? title : `${title} — ${site.name}`
  const url = abs(path)
  const og = image.startsWith('http') ? image : `${SITE_URL}/img/${image}`
  const graph = [...ld]
  if (crumbs.length) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Главная', path: '/' }, ...crumbs].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: abs(c.path),
      })),
    })
  }
  useHead({
    title: fullTitle,
    htmlAttrs: { lang: 'ru' },
    meta: [
      { name: 'description', content: description },
      { name: 'robots', content: noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large' },
      { property: 'og:type', content: type },
      { property: 'og:locale', content: 'ru_RU' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: og },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    link: [
      { rel: 'canonical', href: url },
      { rel: 'alternate', hreflang: 'ru', href: url },
    ],
    script: graph.map((g) => ({ type: 'application/ld+json', innerHTML: JSON.stringify(g) })),
  })
}
