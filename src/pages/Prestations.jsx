import { useSEO, breadcrumb } from '../hooks/useSEO'
import { SERVICES } from '../data/services'
import PageHeader from '../components/PageHeader'
import CardGrid from '../components/CardGrid'
import Section from '../components/Section'
import { ServiceCard, CustomCard, TravelBar } from '../components/Services'
import Quote from '../components/Quote'
import FAQ from '../components/FAQ'
import CTASection from '../components/CTASection'

export default function Prestations() {
  useSEO({
    title: 'Tarifs nettoyage auto, canapé & matelas à domicile | Klin Studio',
    description:
      'Toutes les formules Klin Studio : Auto Essentielle 90€, Auto Premium 120€, canapé dès 40€, matelas dès 30€. Tarifs fixes, intervention à domicile en Île-de-France.',
    canonical: 'https://www.klinstudio.fr/prestations',
    jsonLd: breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Prestations', path: '/prestations' }]),
  })

  return (
    <>
      <PageHeader
        eyebrow="Toutes les formules"
        title="Nos"
        accent="prestations & tarifs"
        intro="Prix fixes, annoncés d'avance. On vient avec le matériel, vous payez après le travail."
      />
      <Section tone="alt">
        <CardGrid>
          {[...SERVICES.map((s) => <ServiceCard key={s.id} s={s} />), <CustomCard key="custom" />]}
        </CardGrid>
        <TravelBar />
      </Section>
      <Section num="→" eyebrow="Estimez votre prix" title="Combien ça coûte pour vous ?" intro="Sélectionnez votre besoin : le message part déjà rempli sur WhatsApp.">
        <div className="max-w-xl"><Quote title="Votre prix en 20 secondes" /></div>
      </Section>
      <FAQ />
      <CTASection />
    </>
  )
}
