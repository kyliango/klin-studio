import { useSEO, faqLd, breadcrumb } from '../hooks/useSEO'
import { SERVICES, AUTO_FAQS } from '../data/services'
import PageHeader from '../components/PageHeader'
import CardGrid from '../components/CardGrid'
import Section from '../components/Section'
import { ServiceCard, TravelBar } from '../components/Services'
import Quote from '../components/Quote'
import FAQ from '../components/FAQ'
import { ReelCard } from '../components/Reels'
import CTASection from '../components/CTASection'
import { IconCheck } from '../components/Icons'

const included = [
  ['Intérieur', "Aspiration complète de l'habitacle et du coffre, jusque dans les recoins."],
  ['Plastiques', 'Dégraissés, puis protégés avec une finition anti-UV et antistatique.'],
  ['Sièges (Premium)', 'Injection-extraction : taches, auréoles et odeurs extraites des fibres.'],
  ['Vitres', 'Intérieur et rétroviseurs sans trace.'],
]

const RESULTS = ['reel-auto', 'auto-2', 'auto-3', 'auto-4']

export default function Auto() {
  useSEO({
    title: 'Nettoyage intérieur voiture à domicile, dès 90€ | Klin Studio',
    description:
      "Nettoyage intérieur auto à domicile à Courbevoie et en Île-de-France : aspiration, sièges shampouinés, vitres sans trace. Dès 90€, paiement après le travail.",
    canonical: 'https://www.klinstudio.fr/auto',
    jsonLd: [faqLd(AUTO_FAQS), breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Nettoyage auto', path: '/auto' }])],
  })

  return (
    <>
      <PageHeader
        eyebrow="Nettoyage auto"
        title="Votre voiture nettoyée"
        accent="chez vous."
        intro="Aspiration en profondeur, sièges shampouinés, vitres sans trace : le résultat d'un détailer professionnel, sans aller au garage."
      />
      <Section tone="alt" num="01" eyebrow="Formules" title="Choisissez votre formule.">
        <CardGrid cols="md:grid-cols-2" className="max-w-5xl">
          {SERVICES.filter((s) => s.group === 'auto').map((s) => <ServiceCard key={s.id} s={s} />)}
        </CardGrid>
        <TravelBar />
      </Section>
      <Section num="02" eyebrow="Ce qui est inclus" title="Un habitacle propre, jusqu'au détail.">
        <div className="grid sm:grid-cols-2 gap-5">
          {included.map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-surface-2 border border-white/10 p-7 flex gap-4">
              <IconCheck className="w-6 h-6 text-good flex-shrink-0 mt-1" />
              <div><h3 className="font-display text-xl font-bold mb-1">{t}</h3><p className="text-ink-soft leading-relaxed">{d}</p></div>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="alt" num="03" eyebrow="Le résultat" title="Des intérieurs impeccables.">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-5xl">
          {RESULTS.map((name, i) => <ReelCard key={name} name={name} n={i + 1} />)}
        </div>
        <p className="mt-8 text-ink-soft text-lg leading-relaxed max-w-xl">
          Résultats réels après une intervention Klin Studio : sièges, plastiques et vitres propres jusque dans les moindres détails, sans quitter votre domicile.
        </p>
      </Section>
      <Section tone="blue" num="04" eyebrow="Votre prix" title="Obtenez votre créneau.">
        <div className="max-w-xl"><Quote initial="auto" /></div>
      </Section>
      <FAQ items={AUTO_FAQS} title="Questions sur le nettoyage auto." />
      <CTASection title="Votre voiture mérite mieux." />
    </>
  )
}
