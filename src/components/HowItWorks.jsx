import Section from './Section'
import { SITE } from '../data/site'
import { IconWhatsApp, IconCalendar, IconCar, IconShield } from './Icons'

const steps = [
  { icon: IconWhatsApp, title: 'Vous nous écrivez', text: 'Un message WhatsApp ou un appel avec votre prestation et votre ville. Réponse rapide.' },
  { icon: IconCalendar, title: 'On confirme le prix et le créneau', text: 'Tarif fixe annoncé d\'avance, rendez-vous sous 48h selon disponibilités.' },
  { icon: IconCar, title: 'On intervient chez vous', text: "On arrive avec le matériel, une prise électrique suffit. Vous n'avez rien à préparer." },
  { icon: IconShield, title: 'Vous payez après', text: 'Vous validez le résultat, puis vous réglez sur place. Aucun acompte.' },
]

export default function HowItWorks() {
  return (
    <Section num="02" eyebrow="Comment ça marche" title="Simple, rapide, sans surprise." tone="alt">
      <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {steps.map((s, i) => (
          <li key={s.title} className="relative rounded-3xl bg-black border border-white/10 p-7 overflow-hidden">
            <span aria-hidden="true" className="absolute -top-4 -right-1 font-display text-[120px] leading-none font-extrabold text-white/[0.04]">{i + 1}</span>
            <s.icon className="w-9 h-9 text-blue-light mb-6" />
            <h3 className="font-display text-xl font-bold mb-3">{s.title}</h3>
            <p className="text-ink-soft leading-relaxed">{s.text}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10 flex flex-col sm:flex-row gap-3">
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn !min-h-[56px] bg-[#25D366] text-black hover:bg-[#2fe474]">
          <IconWhatsApp className="w-5 h-5" /> Démarrer sur WhatsApp
        </a>
      </div>
    </Section>
  )
}
