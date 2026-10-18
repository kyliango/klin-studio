import { Link } from 'react-router-dom'
import { SITE, CITIES } from '../data/site'
import { IconPhone, IconWhatsApp, IconPin, IconInstagram, IconTikTok } from './Icons'

const nav = [
  { label: 'Accueil', to: '/' },
  { label: 'Prestations & tarifs', to: '/prestations' },
  { label: 'Nettoyage auto', to: '/auto' },
  { label: 'Canapé & matelas', to: '/textile' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'Contact', to: '/contact' },
]

const local = [
  { label: 'Nettoyage auto à domicile Courbevoie', to: '/nettoyage-auto-domicile-courbevoie' },
  { label: 'Nettoyage canapé Courbevoie', to: '/nettoyage-canape-domicile-courbevoie' },
  { label: 'Nettoyage matelas Courbevoie', to: '/nettoyage-matelas-domicile-courbevoie' },
  { label: 'Nettoyage fin de chantier Courbevoie', to: '/nettoyage-fin-de-chantier-courbevoie' },
]

const linkCls = 'text-[15px] text-ink-soft hover:text-white transition-colors inline-flex items-center min-h-[36px]'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/10 pt-16 pb-28 lg:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div>
            <Link to="/" className="flex items-center gap-3 mb-4" aria-label="Klin Studio, accueil">
              <img src={SITE.logo} alt="" width="44" height="44" loading="lazy" className="h-11 w-11 rounded-full object-cover ring-1 ring-white/15" />
              <span className="font-display font-bold tracking-[0.18em] uppercase text-sm">Klin Studio</span>
            </Link>
            <p className="text-ink-soft text-[15px] leading-relaxed max-w-xs">
              Nettoyage intérieur auto, canapé et matelas à domicile par injection-extraction. Basé à Courbevoie, on se déplace dans les Hauts-de-Seine et en Île-de-France.
            </p>
            <div className="flex gap-3 mt-5">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram Klin Studio" className="glass w-11 h-11 rounded-lg flex items-center justify-center text-ink-soft hover:text-white transition-colors">
                <IconInstagram className="w-5 h-5" />
              </a>
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok Klin Studio" className="glass w-11 h-11 rounded-lg flex items-center justify-center text-ink-soft hover:text-white transition-colors">
                <IconTikTok className="w-5 h-5" />
              </a>
            </div>
          </div>

          <nav aria-label="Pages du site">
            <p className="font-display text-sm font-semibold tracking-wider uppercase text-ink-mute mb-4">Navigation</p>
            <ul>{nav.map(({ label, to }) => <li key={to}><Link to={to} className={linkCls}>{label}</Link></li>)}</ul>
          </nav>

          <nav aria-label="Services locaux">
            <p className="font-display text-sm font-semibold tracking-wider uppercase text-ink-mute mb-4">Près de chez vous</p>
            <ul>{local.map(({ label, to }) => <li key={to}><Link to={to} className={linkCls}>{label}</Link></li>)}</ul>
          </nav>

          <div>
            <p className="font-display text-sm font-semibold tracking-wider uppercase text-ink-mute mb-4">Contact</p>
            <ul>
              <li><a href={SITE.phoneHref} className={linkCls}><IconPhone className="w-4 h-4 mr-2 text-blue-light" /> {SITE.phone}</a></li>
              <li><a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={linkCls}><IconWhatsApp className="w-4 h-4 mr-2 text-[#25D366]" /> Écrire sur WhatsApp</a></li>
              <li className="text-[15px] text-ink-soft flex items-start min-h-[36px] py-1.5"><IconPin className="w-4 h-4 mr-2 mt-1 text-blue-light flex-shrink-0" /> Courbevoie (92400) · 7j/7, 8h-20h</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col lg:flex-row gap-4 justify-between text-sm text-ink-mute">
          <p>Zone d'intervention : {CITIES.join(' · ')} et toute l'Île-de-France.</p>
          <p>© {new Date().getFullYear()} Klin Studio · Tous droits réservés</p>
        </div>
      </div>
    </footer>
  )
}
