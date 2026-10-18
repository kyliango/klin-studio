import { wa } from '../data/site'
import { IconWhatsApp } from './Icons'

/** Bouton flottant desktop uniquement (sur mobile, c'est la StickyCTA). */
export default function WhatsAppButton() {
  return (
    <a
      href={wa('Bonjour Klin Studio, je souhaite un nettoyage à domicile. Quelles sont vos disponibilités ?')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Klin Studio sur WhatsApp"
      className="hidden lg:flex fixed bottom-6 right-6 z-50 items-center gap-2.5 bg-[#25D366] hover:bg-[#2fe474] text-black font-display font-semibold text-sm px-5 min-h-[48px] rounded-full shadow-2xl shadow-black/40 transition-colors duration-200"
    >
      <IconWhatsApp className="w-5 h-5" />
      Devis sur WhatsApp
    </a>
  )
}
