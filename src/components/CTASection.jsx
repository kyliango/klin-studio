import { SITE, wa } from '../data/site'
import { IconPhone, IconWhatsApp } from './Icons'

export default function CTASection({ title = 'Prêt pour un intérieur impeccable ?', city = 'Courbevoie' }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-black to-[#0a1626] py-16 sm:py-24 lg:py-32">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 70% at 50% 100%, rgba(30,144,255,0.25) 0%, transparent 70%)' }} />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-[2rem] sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] mb-5">{title}</h2>
        <p className="text-ink-soft text-lg sm:text-xl mb-10 max-w-2xl mx-auto">
          Écrivez-nous sur WhatsApp : tarif confirmé et créneau sous 48h à {city} et alentours. Vous ne payez qu'après le travail.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <a href={wa('Bonjour Klin Studio, je souhaite un nettoyage à domicile. Quelles sont vos disponibilités ?')} target="_blank" rel="noopener noreferrer" className="btn !min-h-[60px] w-full sm:w-auto text-lg bg-[#25D366] text-black hover:bg-[#2fe474] hover:-translate-y-0.5">
            <IconWhatsApp className="w-6 h-6" /> Écrire sur WhatsApp
          </a>
          <a href={SITE.phoneHref} className="btn btn-ghost !min-h-[60px] w-full sm:w-auto text-lg">
            <IconPhone className="w-5 h-5 text-blue-light" /> {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
