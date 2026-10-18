import Section from './Section'
import { SITE } from '../data/site'
import { IconStar, IconPin, IconShield, IconCheck, IconWhatsApp, IconInstagram, IconTikTok } from './Icons'

const reviews = [
  { name: 'Marouane Salami', badge: 'Local Guide', text: "Un vrai travail d'orfèvre ! Le résultat est tout simplement bluffant. Chaque recoin, les plastiques, les moquettes, les sièges... tout a été traité." },
  { name: 'Rachid Hbz', text: "Ma voiture était dans un état déplorable et je l'ai retrouvée comme « neuve » ! Je recommande et referai appel à ses services." },
  { name: 'Kurtis Gadike', text: "Excellent travail ! Il a su se déplacer et surpasser mes attentes dans un laps de temps réduit et pour un coût réduit !" },
  { name: 'Souleyman', text: "Super expérience ! L'équipe est arrivée à l'heure, très sympa, et surtout hyper efficace." },
  { name: 'Emmanuel Kpatinde', text: 'Je suis complètement satisfait, travail très pro.' },
]

const perks = [
  { icon: IconPin, title: 'On vient chez vous', desc: "Vous n'avez rien à faire : on arrive avec le matériel et on repart quand c'est propre." },
  { icon: IconCheck, title: 'Injection-extraction', desc: 'La saleté est extraite en profondeur, pas juste masquée en surface.' },
  { icon: IconShield, title: 'Produits adaptés', desc: 'Des formules professionnelles qui nettoient sans abîmer les fibres.' },
  { icon: IconWhatsApp, title: 'Réservation par WhatsApp', desc: 'Un message, un tarif confirmé et un créneau sous 48h. Paiement après le travail.' },
]

const Stars = () => (
  <div className="flex gap-0.5 text-yellow-400" aria-label="5 étoiles sur 5">
    {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} className="w-4 h-4" />)}
  </div>
)

export default function SocialProof() {
  return (
    <>
      <Section tone="alt" num="04" eyebrow="Pourquoi nous" title="Pourquoi nous faire confiance.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {perks.map((p) => (
            <li key={p.title} className="rounded-3xl bg-black border border-white/10 p-5 sm:p-7 flex sm:block gap-4">
              <span className="w-12 h-12 flex-shrink-0 rounded-2xl bg-blue/15 flex items-center justify-center sm:mb-5"><p.icon className="w-6 h-6 text-blue-light" /></span>
              <div>
                <h3 className="font-display text-lg font-bold mb-1.5 sm:mb-2">{p.title}</h3>
                <p className="text-ink-soft leading-relaxed">{p.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section num="05" eyebrow="Avis Google" title="Ils nous ont fait confiance.">
        <a href={SITE.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 mb-8 px-4 min-h-[48px] rounded-full bg-white/[0.06] border border-white/15 hover:bg-white/10 transition-colors">
          <span className="font-display font-extrabold text-xl">4,9</span><Stars />
          <span className="text-ink-soft text-sm">Voir tous les avis Google →</span>
        </a>
        <ul className="flex lg:grid lg:grid-cols-3 gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0 scroll-px-4 pb-2">
          {reviews.slice(0, 5).map((r) => (
            <li key={r.name} className="snap-center shrink-0 w-[85%] sm:w-[55%] md:w-[45%] lg:w-auto rounded-3xl bg-surface-2 border border-white/10 p-6 flex flex-col gap-4">
              <Stars />
              <p className="text-ink leading-relaxed flex-1">« {r.text} »</p>
              <p className="text-sm"><span className="font-semibold">{r.name}</span>{r.badge && <span className="text-ink-mute"> · {r.badge}</span>}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="bg-surface py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center gap-8 md:gap-12">
          <div className="flex gap-4 flex-shrink-0">
            {[['social-insta', 'Profil Instagram Klin Studio'], ['social-tiktok', 'Profil TikTok Klin Studio']].map(([n, alt]) => (
              <img key={n} src={`/medias/opt/${n}.jpg`} alt={alt} loading="lazy" width="420" height="912" className="w-[42vw] max-w-[170px] h-auto rounded-2xl border border-white/10 object-cover object-top" />
            ))}
          </div>
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold mb-3">Suivez nos avant / après.</h2>
            <p className="text-ink-soft text-lg mb-6 max-w-md">Interventions en cours, résultats et conseils d'entretien : tout ce qu'on fait, on le montre.</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><IconInstagram className="w-5 h-5" /> Instagram</a>
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><IconTikTok className="w-5 h-5" /> TikTok</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
