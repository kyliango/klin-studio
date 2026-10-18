import { SITE, wa } from '../data/site'
import { IconPhone, IconWhatsApp } from './Icons'

/** Barre d'action fixe sur mobile : appel + WhatsApp. */
export default function StickyCTA() {
  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-black/95 backdrop-blur-xl border-t border-white/10 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-[auto_1fr] gap-2">
        <a href={SITE.phoneHref} aria-label="Appeler Klin Studio" className="btn btn-ghost !px-5">
          <IconPhone className="w-5 h-5 text-blue-light" /> Appeler
        </a>
        <a href={wa('Bonjour Klin Studio, je souhaite un nettoyage à domicile. Quelles sont vos disponibilités ?')} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-black hover:bg-[#2fe474]">
          <IconWhatsApp className="w-5 h-5" /> Devis WhatsApp
        </a>
      </div>
    </div>
  )
}
