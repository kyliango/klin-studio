import { Link } from 'react-router-dom'
import { useSEO, breadcrumb, faqLd, serviceLd } from '../hooks/useSEO'
import { SITE, wa } from '../data/site'
import FAQ from './FAQ'
import CTASection from './CTASection'
import { IconCheck, IconPhone, IconWhatsApp, IconPin, IconArrow } from './Icons'

const BASE = SITE.url

/** Gabarit des pages SEO locales (une par service, ciblant "<service> + Courbevoie"). */
export default function LocalPage({ page }) {
  const { path, seoTitle, description, eyebrow, h1, h1Accent, intro, sections, checklistTitle, checklist, priceTitle, prices, priceNote, priceFrom, zone, faqs, related, whatsappQuote } = page

  useSEO({
    title: seoTitle,
    description,
    canonical: `${BASE}${path}`,
    jsonLd: [
      serviceLd({ name: h1 + ' ' + h1Accent, description, path, price: priceFrom }),
      breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Prestations', path: '/prestations' }, { name: eyebrow, path }]),
      faqLd(faqs),
    ],
  })

  return (
    <>
      <div className="pt-28 sm:pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <nav aria-label="Fil d'Ariane" className="text-sm text-ink-mute mb-6">
            <Link to="/" className="hover:text-white">Accueil</Link> <span aria-hidden="true">/</span>{' '}
            <Link to="/prestations" className="hover:text-white">Prestations</Link> <span aria-hidden="true">/</span>{' '}
            <span className="text-ink-soft">{eyebrow}</span>
          </nav>

          <header className="mb-10">
            <span className="eyebrow mb-5"><span className="w-5 h-px bg-blue" /> {eyebrow}</span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight mb-6">
              {h1} <span className="text-blue-light">{h1Accent}</span>
            </h1>
            <p className="text-ink-soft text-lg leading-relaxed max-w-2xl mb-8">{intro}</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={wa(`Bonjour Klin Studio, je souhaite ${eyebrow.split('·')[0].trim().toLowerCase()} à domicile. Quelles sont vos disponibilités ?`)} target="_blank" rel="noopener noreferrer" className="btn !min-h-[56px] bg-[#25D366] text-black hover:bg-[#2fe474]">
                <IconWhatsApp className="w-5 h-5" /> Devis sur WhatsApp
              </a>
              <a href={SITE.phoneHref} className="btn btn-ghost !min-h-[56px]">
                <IconPhone className="w-5 h-5 text-blue-light" /> {SITE.phone}
              </a>
            </div>
          </header>

          <div className="space-y-6">
            {sections.map((s) => (
              <section key={s.title} className="bg-surface-2 border border-white/10 rounded-2xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold mb-4">{s.title}</h2>
                {s.paragraphs.map((p, i) => <p key={i} className="text-ink-soft leading-relaxed mb-4 last:mb-0">{p}</p>)}
              </section>
            ))}

            <section className="bg-surface-2 border border-white/10 rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold mb-4">{checklistTitle}</h2>
              <ul className="space-y-3">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-soft">
                    <IconCheck className="w-5 h-5 text-good flex-shrink-0 mt-0.5" /> {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-surface-2 border border-white/10 rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold mb-4">{priceTitle}</h2>
              {prices ? (
                <table className="w-full mb-4">
                  <caption className="sr-only">{priceTitle}</caption>
                  <tbody>
                    {prices.map((row) => (
                      <tr key={row.label} className="border-b border-white/10 last:border-0">
                        <th scope="row" className="py-3 text-left font-normal text-ink-soft">{row.label}</th>
                        <td className="py-3 pl-3 font-display font-bold text-right text-lg whitespace-nowrap">{row.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
              <p className="text-ink-mute text-[15px]">{priceNote}</p>
              {whatsappQuote && (
                <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
                  <IconWhatsApp className="w-5 h-5 text-[#25D366]" /> Devis gratuit par WhatsApp
                </a>
              )}
            </section>

            <section className="bg-surface-2 border border-white/10 rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold mb-4 flex items-center gap-2"><IconPin className="w-6 h-6 text-blue-light" /> Zone d'intervention</h2>
              <p className="text-ink-soft leading-relaxed">{zone}</p>
              <p className="text-ink-mute text-[15px] mt-3">Déplacement offert jusqu'à 15 km autour de Courbevoie, puis +10€ jusqu'à 25 km et +20€ jusqu'à 40 km.</p>
            </section>
          </div>

          <aside aria-label="Autres prestations" className="mt-10">
            <h2 className="font-display text-lg font-semibold mb-3">Autres prestations à Courbevoie</h2>
            <ul className="flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full glass text-[15px] hover:bg-white/10 transition-colors">
                    {r.label} <IconArrow className="w-4 h-4 text-blue-light" />
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>

      <FAQ items={faqs} title={`Questions sur le ${eyebrow.split('·')[0].trim().toLowerCase()}`} />
      <CTASection />
    </>
  )
}
