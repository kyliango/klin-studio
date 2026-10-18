import { SITE, wa } from '../data/site'
import Quote from './Quote'
import { IconPhone, IconStar, IconCheck, IconWhatsApp } from './Icons'

const proofs = ['Intervention sous 48h', 'On vient chez vous', 'Paiement après le travail']

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden pt-24 pb-14 sm:pt-28 lg:pt-36 lg:pb-24">
      <div className="absolute inset-0 z-0">
        <video
          src="/medias/opt/hero.mp4" poster="/medias/opt/hero.jpg"
          autoPlay muted loop playsInline preload="metadata" aria-hidden="true"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/65 lg:bg-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70" />
        <div className="absolute -left-40 top-1/3 w-[600px] h-[600px] rounded-full bg-blue/10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-16 items-center">
        <div>
          <a
            href={SITE.googleMaps} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 mb-5 sm:mb-7 pl-3 pr-4 min-h-[44px] rounded-full bg-white/[0.07] border border-white/15 text-sm hover:bg-white/10 transition-colors"
          >
            <span className="flex gap-0.5 text-yellow-400">{Array.from({ length: 5 }).map((_, i) => <IconStar key={i} className="w-4 h-4" />)}</span>
            <span className="font-semibold">4,9/5</span>
            <span className="text-ink-mute">sur Google</span>
          </a>

          <h1 className="font-display text-[2.5rem] sm:text-6xl xl:text-[5.25rem] font-extrabold leading-[1.04] mb-5 sm:mb-7">
            Votre intérieur
            <br />
            <span className="text-blue-light">comme neuf.</span>
            <br />
            <span className="text-white/90 text-[0.62em] font-bold">Chez vous, à Courbevoie.</span>
          </h1>

          <p className="text-ink-soft text-[17px] sm:text-xl leading-relaxed mb-6 sm:mb-8 max-w-xl">
            Nettoyage <strong className="text-white">auto, canapé et matelas</strong> à domicile par injection-extraction.
            Taches, odeurs et acariens disparaissent. À partir de <strong className="text-white">30€</strong>.
          </p>

          <div className="lg:hidden flex flex-col sm:flex-row gap-3 mb-6">
            <a href={wa('Bonjour Klin Studio, je souhaite un nettoyage à domicile. Quelles sont vos disponibilités ?')} target="_blank" rel="noopener noreferrer" className="btn !min-h-[56px] text-base bg-[#25D366] text-black hover:bg-[#2fe474] sm:flex-1">
              <IconWhatsApp className="w-6 h-6" /> Devis gratuit sur WhatsApp
            </a>
            <a href={SITE.phoneHref} className="btn btn-ghost !min-h-[56px] text-base sm:flex-1">
              <IconPhone className="w-5 h-5 text-blue-light" /> Appeler
            </a>
          </div>

          <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-2 lg:mb-8">
            {proofs.map((t) => (
              <li key={t} className="flex items-center gap-2 text-[15px] text-ink-soft">
                <IconCheck className="w-5 h-5 text-good flex-shrink-0" /> {t}
              </li>
            ))}
          </ul>

          <a href={SITE.phoneHref} className="hidden lg:inline-flex items-center gap-2 font-semibold text-ink-soft hover:text-white transition-colors min-h-[44px]">
            <IconPhone className="w-5 h-5 text-blue-light" /> Préférez-vous appeler ? {SITE.phone}
          </a>
        </div>

        <Quote wide />
      </div>
    </section>
  )
}
