import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

/**
 * SEO/GEO для демо: canonical на настоящий сайт (демо в noindex), Open Graph,
 * JSON-LD школы и FAQPage, и текстовая выжимка в <noscript> для ботов без JavaScript.
 * Данные берутся из content/ основного сайта, чтобы не расходились.
 */
type L = 'ru' | 'en'
const ROOT = path.resolve(import.meta.dirname, '../..')
const read = (p: string) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'))
const SITE = 'https://snow-school.kz'
const DEMO = 'https://adirov.github.io/ski-school/hybrid/'
const PICK = [1, 3, 4, 6, 7, 9, 11, 14, 10, 15]
const clean = (s: string) =>
  s
    .split(/(?<=\.)\s+/)
    .filter((x) => !/странице|статье|page|article/i.test(x))
    .join(' ')
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

export function seo(): Plugin {
  return {
    name: 'school-seo',
    transformIndexHtml(html) {
      const lang: L = /<html lang="en"/.test(html) ? 'en' : 'ru'
      const faq = (read('content/faq.json') as { q: Record<L, string>; a: Record<L, string>; confirmed?: boolean }[])
        .filter((_, i) => PICK.includes(i))
        .filter((x) => x.confirmed !== false)
      const prices = read('content/prices.json')
      const site = read('content/site.json')
      const tr = (v: Record<L, string>) => v[lang]
      const items = prices.groups.flatMap((g: { items: { name: Record<L, string>; hours: number; price: number; unit: string }[] }) => g.items)
      const hours = (h: number) => (lang === 'ru' ? `${String(h).replace('.', ',')} ч` : `${h} h`)
      const money = (n: number) => `${n.toLocaleString(lang === 'ru' ? 'ru-RU' : 'en-US')} ₸`
      const url = `${DEMO}${lang === 'en' ? 'en/' : ''}`
      const image = `${DEMO}photos/ski-instructor-carving-1400.webp`
      const desc = tr(site.brand.shortDescription)

      const org = {
        '@context': 'https://schema.org',
        '@type': ['SportsActivityLocation', 'LocalBusiness'],
        '@id': `${SITE}/#organization`,
        name: 'Almaty Snowboard School',
        url: `${SITE}/${lang}/`,
        description: desc,
        image,
        logo: `${SITE}/brand/logo-512.png`,
        telephone: site.contacts.phone.value,
        foundingDate: '2005',
        priceRange: '40 000–240 000 KZT',
        currenciesAccepted: 'KZT',
        address: { '@type': 'PostalAddress', addressLocality: lang === 'ru' ? 'Алматы' : 'Almaty', addressCountry: 'KZ' },
        areaServed: ['Шымбулак', 'Ак-Булак', 'Ой-Карагай', 'Лесная Сказка'].map((n, i) => ({
          '@type': 'SkiResort',
          name: lang === 'ru' ? n : ['Shymbulak', 'Ak-Bulak', 'Oi-Karagai', 'Lesnaya Skazka'][i],
        })),
        knowsLanguage: ['ru', 'en'],
        makesOffer: items.map((x: { name: Record<L, string>; hours: number; price: number; unit: string }) => ({
          '@type': 'Offer',
          name: `${tr(x.name)}, ${hours(x.hours)}`,
          price: x.price,
          priceCurrency: 'KZT',
          ...(x.unit === 'person' ? { eligibleQuantity: { '@type': 'QuantitativeValue', unitText: lang === 'ru' ? 'с человека' : 'per person' } } : {}),
        })),
      }
      const faqLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((x) => ({
          '@type': 'Question',
          name: x.q[lang],
          acceptedAnswer: { '@type': 'Answer', text: clean(x.a[lang]) },
        })),
      }
      const ld = (o: unknown) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

      const head = [
        `<link rel="canonical" href="${SITE}/${lang}/" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="Almaty Snowboard School" />`,
        `<meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:title" content="${esc(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? 'Almaty Snowboard School')}" />`,
        `<meta property="og:description" content="${esc(desc)}" />`,
        `<meta property="og:image" content="${image}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        ld(org),
        ld(faqLd),
      ].join('\n    ')

      const list = items
        .map((x: { name: Record<L, string>; hours: number; price: number; unit: string }) =>
          `<li>${esc(tr(x.name))}, ${hours(x.hours)}: ${money(x.price)}${x.unit === 'person' ? (lang === 'ru' ? ' с человека' : ' per person') : ''}</li>`,
        )
        .join('')
      const noscript = `<noscript><main style="padding:24px;color:#f4f4f1;background:#000;font-family:sans-serif">
      <h1>Almaty Snowboard School</h1><p>${esc(desc)}</p>
      <h2>${lang === 'ru' ? 'Цены' : 'Prices'}</h2><ul>${list}</ul><p>${esc(tr(prices.notIncluded))}</p>
      <h2>${lang === 'ru' ? 'Вопросы' : 'FAQ'}</h2>${faq.map((x) => `<h3>${esc(x.q[lang])}</h3><p>${esc(clean(x.a[lang]))}</p>`).join('')}
      <p>${lang === 'ru' ? 'Запись' : 'Booking'}: <a href="tel:+77775259885">+7 777 525 98 85</a>, <a href="https://wa.me/77775259885">WhatsApp</a></p>
    </main></noscript>`
      return html.replace('</head>', `    ${head}\n  </head>`).replace('<div id="root">', `${noscript}\n    <div id="root">`)
    },
  }
}
