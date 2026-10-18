import { useSEO, faqLd } from '../hooks/useSEO'
import { FAQS } from '../data/site'
import Hero        from '../components/Hero'
import TrustBar    from '../components/TrustBar'
import Services    from '../components/Services'
import HowItWorks  from '../components/HowItWorks'
import Reels       from '../components/Reels'
import SocialProof from '../components/SocialProof'
import FAQ         from '../components/FAQ'
import CTASection  from '../components/CTASection'

export default function Home() {
  useSEO({
    title: 'Nettoyage Auto, Canapé & Matelas à Domicile Courbevoie | Klin Studio',
    description:
      'Nettoyage intérieur auto, canapé et matelas à domicile à Courbevoie et en Île-de-France. Injection-extraction pro, dès 30€, paiement après le travail. Devis rapide par WhatsApp.',
    canonical: 'https://www.klinstudio.fr/',
    jsonLd: faqLd(FAQS),
  })

  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <HowItWorks />
      <Reels />
      <SocialProof />
      <FAQ />
      <CTASection />
    </>
  )
}
