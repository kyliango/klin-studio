import { useSEO, breadcrumb } from '../hooks/useSEO'
import { SITE } from '../data/site'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import CTASection from '../components/CTASection'
import { ReelCard } from '../components/Reels'

const videos = ['reel-1', 'reel-tiguan-resultats', 'reel-3', 'reel-4']

export default function Realisations() {
  useSEO({
    title: 'Avant / après nettoyage auto & canapé à Courbevoie | Klin Studio',
    description: 'Découvrez des interventions réelles de Klin Studio : nettoyage intérieur auto, canapés et matelas à domicile à Courbevoie et en Île-de-France.',
    canonical: 'https://www.klinstudio.fr/realisations',
    jsonLd: breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Réalisations', path: '/realisations' }]),
  })
  return (
    <>
      <PageHeader eyebrow="Réalisations" title="Le résultat," accent="vous le voyez." intro="Des interventions réelles, chez de vrais clients à Courbevoie et dans les Hauts-de-Seine." />
      <Section tone="alt">
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 scroll-px-4 pb-4">
          {videos.map((name, i) => (
            <div key={name} className="snap-center shrink-0 w-[72%] sm:w-[48%] md:w-auto"><ReelCard name={name} n={i + 1} /></div>
          ))}
        </div>
        <p className="mt-10 text-ink-soft text-lg">
          Plus de réalisations sur{' '}
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="text-blue-light font-semibold underline underline-offset-4">Instagram</a>{' '}et{' '}
          <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="text-blue-light font-semibold underline underline-offset-4">TikTok</a>.
        </p>
      </Section>
      <CTASection />
    </>
  )
}
