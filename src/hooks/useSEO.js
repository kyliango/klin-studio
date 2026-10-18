import { useEffect } from 'react'

const BASE = 'https://www.klinstudio.fr'
const DEFAULT_IMAGE = `${BASE}/medias/Logo%20Klin%20studio.png`

function setMeta(attr, key, content) {
  let tag = document.querySelector(`meta[${attr}="${key}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attr, key)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

/**
 * Gère les balises SEO d'une page.
 * @param {string}  title        Titre complet (la marque est à inclure dans la chaîne)
 * @param {string}  description  Meta description (~155 car.)
 * @param {string}  canonical    URL canonique absolue
 * @param {boolean} [noindex]    Page à ne pas indexer (404…)
 * @param {object|object[]} [jsonLd]  Données structurées propres à la page
 */
export function useSEO({ title, description, canonical, noindex = false, jsonLd }) {
  const ldKey = jsonLd ? JSON.stringify(jsonLd) : ''

  useEffect(() => {
    const fullTitle = title || 'Klin Studio · Nettoyage auto, canapé & matelas à domicile'
    document.title = fullTitle

    setMeta('name', 'description', description || '')
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large')

    let link = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonical)
    }

    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description || '')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:image', DEFAULT_IMAGE)
    setMeta('property', 'og:locale', 'fr_FR')
    if (canonical) setMeta('property', 'og:url', canonical)

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description || '')
    setMeta('name', 'twitter:image', DEFAULT_IMAGE)

    // JSON-LD spécifique à la page (remplacé à chaque navigation)
    document.querySelectorAll('script[data-page-ld]').forEach((n) => n.remove())
    if (ldKey) {
      const items = Array.isArray(JSON.parse(ldKey)) ? JSON.parse(ldKey) : [JSON.parse(ldKey)]
      items.forEach((item) => {
        const s = document.createElement('script')
        s.type = 'application/ld+json'
        s.setAttribute('data-page-ld', '')
        s.textContent = JSON.stringify({ '@context': 'https://schema.org', ...item })
        document.head.appendChild(s)
      })
    }
    return () => document.querySelectorAll('script[data-page-ld]').forEach((n) => n.remove())
  }, [title, description, canonical, noindex, ldKey])
}

export const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${BASE}${it.path}`,
  })),
})

export const faqLd = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export const serviceLd = ({ name, description, path, price, city = 'Courbevoie' }) => ({
  '@type': 'Service',
  name,
  description,
  url: `${BASE}${path}`,
  provider: { '@type': 'LocalBusiness', '@id': `${BASE}/#business`, name: 'Klin Studio' },
  areaServed: { '@type': 'City', name: city },
  ...(price
    ? { offers: { '@type': 'Offer', priceCurrency: 'EUR', price: String(price), url: `${BASE}${path}` } }
    : {}),
})
