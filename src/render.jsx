import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import App from './App'
import { SITE } from './data/site'
import { routes, missing, services, zones, promo } from './data/catalog'
export { routes, missing }

const ref = { '@id': SITE.url + '/#business' }
function offers(s, includeService = false) {
  return s.prices.map(([name, price, prefix]) => {
    return {
      '@type': 'Offer',
      url: SITE.url + s.path,
      name,
      description:
        (price ? name + ' · ' + (prefix || '') + price + ' €' : 'Sur devis') +
        (s.textile ? ' · ' + promo : ''),
      price: prefix || !price ? undefined : price,
      priceCurrency: price ? 'EUR' : undefined,
      priceSpecification:
        prefix === 'Dès '
          ? {
              '@type': 'PriceSpecification',
              minPrice: price,
              priceCurrency: 'EUR',
            }
          : undefined,
      itemOffered: includeService
        ? { '@type': 'Service', name: s.h1, provider: ref }
        : undefined,
    }
  })
}
const business = {
  ...ref,
  '@type': 'LocalBusiness',
  name: SITE.name,
  url: SITE.url,
  telephone: SITE.phoneHref.slice(4),
  logo: encodeURI(SITE.url + SITE.logo),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '87 rue de Strasbourg',
    postalCode: '92400',
    addressLocality: 'Courbevoie',
    addressCountry: 'FR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 48.8931779, longitude: 2.2514991 },
  hasMap: SITE.googleMaps,
  image: [
    'canape-angle-beige-chine',
    'canape-u-gris-capitonne',
    'canape-convertible-velours-bordeaux',
    'canape-panoramique-gris-clair',
    'chaise-apres',
  ].map((n) => SITE.url + '/medias/chantiers/' + n + '.jpg'),
  sameAs: [SITE.instagram, SITE.tiktok, SITE.googleMaps],
  priceRange: '10€ – 140€',
  areaServed: zones,
  openingHours: 'Mo-Su 07:00-22:00',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Nettoyage à domicile',
    itemListElement: services.flatMap((s) => offers(s, true)),
  },
}
function Head({ page: p }) {
  const url = SITE.url + p.path
  const title =
    (p.path === '/'
      ? 'Nettoyage canapé, matelas et tapis à Paris et dans le 92'
      : p.h1) + ' | Klin Studio'
  const crumbs = [['Accueil', '/']]
  if (p.related) crumbs.push(['Nos conseils', '/actualites'])
  if (p.id) crumbs.push(['Prestations', '/prestations'])
  if (p.path !== '/') crumbs.push([p.h1, p.path])
  const graph = [
    business,
    {
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map(([name, path], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: SITE.url + path,
      })),
    },
  ]
  if (p.id)
    graph.push({
      '@type': 'Service',
      name: p.h1,
      url,
      description: p.desc,
      provider: ref,
      areaServed: p.city || zones,
      offers: offers(p),
    })
  if (p.faq)
    graph.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  if (p.related)
    graph.push({
      '@type': 'Article',
      headline: p.h1,
      description: p.desc,
      mainEntityOfPage: url,
      author: ref,
      publisher: ref,
    })
  const og = {
    url,
    title,
    description: p.desc,
    type: p.related ? 'article' : 'website',
    locale: 'fr_FR',
    site_name: SITE.name,
    image: SITE.url + '/medias/chantiers/canape-angle-beige-chine.jpg',
  }
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={p.desc} />
      <link rel="canonical" href={url} />
      {p === missing && <meta name="robots" content="noindex" />}
      {Object.entries(og).map(([k, v]) => (
        <meta key={k} property={'og:' + k} content={v} />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': graph,
          }).replace(/</g, '\\u003c'),
        }}
      />
    </>
  )
}
export function render(page) {
  return {
    head: renderToStaticMarkup(<Head page={page} />),
    html: renderToString(
      <StaticRouter location={page.path}>
        <App />
      </StaticRouter>,
    ),
  }
}
