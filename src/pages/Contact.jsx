import { useSEO, breadcrumb } from '../hooks/useSEO'
import { SITE, CITIES } from '../data/site'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import Quote from '../components/Quote'
import { IconPhone, IconWhatsApp, IconPin, IconClock, IconInstagram, IconTikTok } from '../components/Icons'

const Row = ({ icon: Icon, label, value, href, color = 'text-blue-light' }) => {
  const body = (
    <div className="flex items-center gap-4">
      <span className="w-12 h-12 rounded-2xl bg-blue/15 flex items-center justify-center flex-shrink-0"><Icon className={`w-6 h-6 ${color}`} /></span>
      <div><p className="text-sm text-ink-mute">{label}</p><p className="font-display font-semibold text-lg">{value}</p></div>
    </div>
  )
  const cls = 'block rounded-2xl bg-surface-2 border border-white/10 p-4 min-h-[72px]'
  return href
    ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`${cls} hover:border-blue/50 transition-colors`}>{body}</a>
    : <div className={cls}>{body}</div>
}

export default function Contact() {
  useSEO({
    title: 'Contact & devis WhatsApp | Klin Studio Courbevoie',
    description:
      'Contactez Klin Studio par WhatsApp ou au 07 56 85 27 58 pour un nettoyage auto, canapé ou matelas à domicile à Courbevoie et en Île-de-France. 7j/7, 8h-20h.',
    canonical: 'https://www.klinstudio.fr/contact',
    jsonLd: breadcrumb([{ name: 'Accueil', path: '/' }, { name: 'Contact', path: '/contact' }]),
  })

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Parlons de"
        accent="votre nettoyage."
        intro="Écrivez-nous sur WhatsApp ou appelez : tarif confirmé et créneau sous 48h."
      />
      <Section tone="alt">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="flex flex-col gap-3">
            <Row icon={IconWhatsApp} label="WhatsApp (le plus rapide)" value="Écrire à Klin Studio" href={SITE.whatsapp} color="text-[#25D366]" />
            <Row icon={IconPhone} label="Téléphone" value={SITE.phone} href={SITE.phoneHref} />
            <Row icon={IconClock} label="Horaires" value="7j/7 · 8h – 20h" />
            <Row icon={IconPin} label="Basé à" value="Courbevoie (92400)" href={SITE.googleMaps} />
            <Row icon={IconInstagram} label="Instagram" value="@klinstudio.fr" href={SITE.instagram} />
            <Row icon={IconTikTok} label="TikTok" value="@klinstudio.fr" href={SITE.tiktok} />
            <div className="rounded-2xl bg-surface-2 border border-white/10 p-5 mt-2">
              <p className="font-display font-semibold mb-3">Zones d'intervention</p>
              <ul className="flex flex-wrap gap-2">
                {CITIES.map((c) => <li key={c} className="text-sm px-3 py-1.5 rounded-full bg-blue/10 border border-blue/20 text-ink-soft">{c}</li>)}
              </ul>
              <p className="text-sm text-ink-mute mt-3">Et toute l'Île-de-France : déplacement offert jusqu'à 15 km.</p>
            </div>
          </div>
          <Quote title="Obtenez votre créneau" />
        </div>
      </Section>
    </>
  )
}
