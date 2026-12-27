import { useEffect, useState } from 'react'
import { SITE, wa } from '../data/site'
import { services, cities, zones } from '../data/catalog'
import { IconPhone, IconWhatsApp } from './Icons'
export const photoLink = wa(
  'Bonjour Klin Studio, je souhaite un devis. Je joins les photos des articles à nettoyer.',
)
export function Actions() {
  return (
    <div className="flex flex-wrap gap-3 my-6">
      <a className="btn btn-primary" href="#devis">
        Demander un devis →
      </a>
      <a className="btn btn-ghost" href={photoLink}>
        <IconWhatsApp width="20" /> WhatsApp avec photo
      </a>
    </div>
  )
}
function Links() {
  return (
    <>
      {services.map((s) => (
        <a key={s.path} href={s.path}>
          {s.label}
        </a>
      ))}
      <a href="/prestations">Tous les tarifs</a>
      <a href="/textile">Nettoyage textile</a>
    </>
  )
}
export function Header() {
  const [open, setOpen] = useState(false)
  const [away, setAway] = useState(false)
  // Sur mobile, l'en-tête s'efface en descendant et revient dès qu'on remonte.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = Math.max(0, window.scrollY)
      if (Math.abs(y - last) < 6) return
      setAway(y > last && y > 80)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <>
      <header
        className={away && !open ? 'away' : undefined}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false)
            e.currentTarget.querySelector('details').open = false
          }
        }}
      >
        <a className="flex items-center gap-2" href="/">
          <img
            src={SITE.logo}
            width="2160"
            height="2160"
            className="w-12 rounded-full"
            alt="Klin Studio"
          />
          <span className="hidden sm:inline font-display uppercase text-sm tracking-widest">
            Klin Studio
          </span>
        </a>
        <nav className={open ? 'opened' : ''}>
          <a href="/">Accueil</a>
          <a href="/a-propos">À propos</a>
          <details>
            <summary>Nos services</summary>
            <div>
              <Links />
              <a href="/realisations">Réalisations</a>
            </div>
          </details>
          <a href="/professionnels">Professionnels</a>
          <a href="/actualites">Nos conseils</a>
          <a href="/contact">Contact</a>
          <a className="in-menu" href={SITE.phoneHref}>
            <IconPhone width="18" /> {SITE.phone}
          </a>
          <a className="in-menu" href={photoLink}>
            <IconWhatsApp width="18" /> WhatsApp
          </a>
        </nav>
        <a className="hidden sm:block" href={SITE.phoneHref}>
          {SITE.phone}
        </a>
        <a className="btn btn-primary" href="/contact#devis">
          Prendre rendez-vous
        </a>
        <button
          className="burger"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
    </>
  )
}
export function Footer({ hasQuote }) {
  return (
    <>
      <footer>
        <div>
          <h3>Klin Studio</h3>
          <p>Courbevoie · 7j/7 · 7h – 22h</p>
          <a href={SITE.phoneHref}>{SITE.phone}</a>
          <a href="/realisations">Réalisations</a>
          <a href={SITE.instagram}>Instagram</a>
          <a href={SITE.tiktok}>TikTok</a>
          <a href="/mentions-legales">Mentions légales</a>
          <a href="/confidentialite">Confidentialité</a>
        </div>
        <div>
          <h3>Prestations</h3>
          <Links />
        </div>
        <div>
          <h3>Canapé à domicile</h3>
          {cities.map((s) => (
            <a key={s.path} href={s.path}>
              {s.city}
            </a>
          ))}
        </div>
        <div>
          <h3>Zones desservies</h3>
          <p>{zones.join(' · ')}</p>
          {['auto', 'matelas'].map((id) => (
            <a key={id} href={'/nettoyage-' + id + '-domicile-courbevoie'}>
              Nettoyage {id} à Courbevoie
            </a>
          ))}
        </div>
      </footer>
      <aside>
        <a className="md:hidden" href={hasQuote ? '#devis' : '/contact#devis'}>
          Devis
        </a>
        <a href={photoLink} aria-label="WhatsApp">
          <IconWhatsApp width="22" />
          <span>WhatsApp</span>
        </a>
        <a href={SITE.phoneHref} aria-label="Appeler">
          <IconPhone width="20" />
          <span>Appeler</span>
        </a>
      </aside>
    </>
  )
}
