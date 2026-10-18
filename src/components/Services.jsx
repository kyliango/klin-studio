import { Link } from 'react-router-dom'
import { SITE, wa } from '../data/site'
import { SERVICES, TRAVEL } from '../data/services'
import Section from './Section'
import CardGrid from './CardGrid'
import { IconCheck, IconPin, IconArrow, IconWhatsApp } from './Icons'

export function ServiceCard({ s }) {
  const href = wa(`Bonjour Klin Studio, je souhaite ${s.msg}. Quelles sont vos disponibilités ?`)
  return (
    <article className={`relative rounded-3xl p-6 sm:p-7 flex flex-col gap-5 border w-full ${
      s.featured ? 'bg-gradient-to-b from-[#0d2038] to-surface-2 border-blue/70 shadow-2xl shadow-blue/15' : 'bg-surface-2 border-white/10'
    }`}>
      {s.featured && <span className="absolute -top-3.5 left-7 text-xs font-bold tracking-wider uppercase px-3.5 py-1.5 bg-blue-dark rounded-full text-white">Le plus demandé</span>}
      <div className="flex items-center justify-between">
        <span className="w-12 h-12 rounded-2xl bg-blue/15 flex items-center justify-center"><s.icon className="w-6 h-6 text-blue-light" /></span>
        <span className="text-sm text-ink-mute">{s.duration}</span>
      </div>
      <div>
        <h3 className="font-display text-xl font-bold mb-2">{s.title}</h3>
        <p className="font-display text-4xl font-extrabold">{s.price}</p>
      </div>
      <p className="text-ink-soft leading-relaxed">{s.desc}</p>
      <ul className="flex flex-col gap-2.5 flex-1 border-t border-white/10 pt-5">
        {s.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[15px] text-ink-soft"><IconCheck className="w-4 h-4 text-good flex-shrink-0 mt-1" /> {f}</li>
        ))}
      </ul>
      <p className="text-sm text-ink-mute">{s.note}</p>
      <a href={href} target="_blank" rel="noopener noreferrer" className={`btn w-full ${s.featured ? 'btn-primary' : 'btn-ghost'}`}>
        <IconWhatsApp className="w-5 h-5" /> {s.quote ? 'Demander un devis' : 'Choisir'}
      </a>
      <Link to={s.link} className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-blue-light hover:text-white transition-colors min-h-[44px]">
        Voir le détail <IconArrow className="w-4 h-4" />
      </Link>
    </article>
  )
}

export function CustomCard() {
  return (
    <article className="rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 border border-dashed w-full border-white/25 bg-white/[0.02]">
      <div>
        <h3 className="font-display text-2xl font-bold mb-3">Un autre besoin ?</h3>
        <p className="text-ink-soft leading-relaxed">Siège auto bébé, tapis, plusieurs canapés, véhicule utilitaire… Envoyez-nous une photo, on vous répond avec un tarif.</p>
      </div>
      <a href={wa('Bonjour Klin Studio, j\'ai un besoin particulier. Je vous envoie une photo.')} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
        <IconWhatsApp className="w-5 h-5 text-[#25D366]" /> Envoyer une photo
      </a>
    </article>
  )
}

export function TravelBar() {
  return (
    <div className="mt-6 bg-surface-2 border border-white/10 rounded-3xl px-7 py-5 flex flex-col lg:flex-row lg:items-center gap-4">
      <div className="flex items-center gap-2 font-display font-semibold"><IconPin className="w-5 h-5 text-blue-light" /> Frais de déplacement</div>
      <ul className="flex flex-wrap gap-x-7 gap-y-2">
        {TRAVEL.map((d) => (
          <li key={d.range} className="flex items-center gap-2 text-[15px]">
            <span className="text-ink-mute">{d.range}</span>
            <span className={`font-semibold ${d.highlight ? 'text-good' : 'text-white'}`}>{d.price}</span>
          </li>
        ))}
      </ul>
      <span className="text-sm text-ink-mute lg:ml-auto">Calculé depuis Courbevoie</span>
    </div>
  )
}

export default function Services() {
  return (
    <Section id="tarifs" num="01" eyebrow="Prestations & tarifs" title="Des prix clairs, annoncés d'avance." intro="Tarifs fixes, aucune mauvaise surprise. Vous payez sur place, une fois le résultat validé.">
      <CardGrid>
        {[...SERVICES.map((s) => <ServiceCard key={s.id} s={s} />), <CustomCard key="custom" />]}
      </CardGrid>
      <TravelBar />
      <div className="mt-6">
        <Link to="/prestations" className="inline-flex items-center gap-2 font-semibold text-blue-light hover:text-white transition-colors min-h-[44px]">
          Voir toutes les prestations en détail <IconArrow className="w-4 h-4" />
        </Link>
      </div>
    </Section>
  )
}
