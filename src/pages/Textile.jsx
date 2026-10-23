import { useSEO, faqLd, breadcrumb } from '../hooks/useSEO'
import { SERVICES, TEXTILE_FAQS } from '../data/services'
import PageHeader from '../components/PageHeader'
import CardGrid from '../components/CardGrid'
import Section from '../components/Section'
import { ServiceCard, TravelBar } from '../components/Services'
import Quote from '../components/Quote'
import FAQ from '../components/FAQ'
import { ReelCard } from '../components/Reels'
import CTASection from '../components/CTASection'
import { IconCheck } from '../components/Icons'

const benefits = [
  ['Taches', "Extraites en profondeur, pas juste estompées."],
  ['Odeurs', 'Les causes disparaissent avec la saleté : plus de masquage au parfum.'],
  ['Acariens', 'Matelas et canapés assainis pour un intérieur plus sain.'],
  ['Couleurs', 'Les fibres retrouvent leur éclat.'],
]

const PHOTOS = ['/medias/opt/canape-resultat.jpg', '/medias/opt/canape-resultat-2.jpg']

export default function Textile() {
  useSEO({
    title: 'Nettoyage canapé et matelas à domicile, dès 40€ | Klin Studio',
    description:
      'Klin Studio nettoie canapés, fauteuils, matelas et tapis à domicile par injection-extraction. Taches, odeurs et acariens éliminés. Dès 40€, paiement après le travail.',
    canonical: 'https://www.klinstudio.fr/textile',
    jsonLd: [faqLd(TEXTILE_FAQS), breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Canapé & matelas', path: '/textile' }])],
  })

  return (
    <>
      <PageHeader
        eyebrow="Canapé, matelas & tapis"
        title="Vos textiles"
        accent="comme neufs."
        intro="Injection-extraction à domicile : on élimine taches, odeurs et acariens, sans déplacer vos meubles."
      />
      <Section tone="alt" num="01" eyebrow="Tarifs" title="Canapé, matelas, tapis.">
        <CardGrid cols="md:grid-cols-2" className="max-w-5xl">
          {SERVICES.filter((s) => s.group === 'textile').map((s) => <ServiceCard key={s.id} s={s} />)}
        </CardGrid>
        <TravelBar />
      </Section>
      <Section num="02" eyebrow="Le résultat" title="Ce que vous allez constater.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-surface-2 border border-white/10 p-7">
              <IconCheck className="w-6 h-6 text-good mb-4" />
              <h3 className="font-display text-xl font-bold mb-2">{t}</h3>
              <p className="text-ink-soft leading-relaxed">{d}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="alt" num="03" eyebrow="Exemple" title="Des textiles redevenus nets.">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6 max-w-3xl">
          {PHOTOS.map((src, i) => (
            <img
              key={src} src={src} alt={`Canapé nettoyé à domicile par Klin Studio, résultat après injection-extraction (${i + 1})`}
              loading="lazy" width="720" height="1280"
              className="w-full rounded-[28px] border-2 border-white/10 object-cover"
              style={{ aspectRatio: '9/16' }}
            />
          ))}
          <ReelCard name="textile-video" n="textile" />
        </div>
        <p className="mt-8 text-ink-soft text-lg leading-relaxed max-w-xl">
          Résultats réels après injection-extraction : taches et auréoles extraites, tissu propre et frais, sans déplacer votre canapé.
        </p>
      </Section>
      <Section tone="blue" num="04" eyebrow="Votre prix" title="Obtenez votre créneau.">
        <div className="max-w-xl"><Quote initial="canape" /></div>
      </Section>
      <FAQ items={TEXTILE_FAQS} title="Questions sur le nettoyage textile." />
      <CTASection title="Redonnez vie à vos textiles." />
    </>
  )
}
