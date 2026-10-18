import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE, wa } from '../data/site'
import { IconPhone, IconWhatsApp } from './Icons'

const links = [
  { label: 'Accueil',      to: '/' },
  { label: 'Prestations',  to: '/prestations' },
  { label: 'Auto',         to: '/auto' },
  { label: 'Canapé & matelas', to: '/textile' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'Contact',      to: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 py-2.5' : 'bg-transparent py-4'
        }`}
      >
        <nav aria-label="Navigation principale" className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label="Klin Studio, accueil">
            <img src={SITE.logo} alt="" width="40" height="40" className="h-10 w-10 rounded-full object-cover ring-1 ring-white/15" />
            <span className="font-display font-bold text-sm tracking-[0.18em] uppercase">Klin Studio</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-7">
            {links.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={pathname === to ? 'page' : undefined}
                  className={`text-[15px] font-medium transition-colors py-2 border-b-2 ${
                    pathname === to ? 'text-white border-blue' : 'text-ink-soft border-transparent hover:text-white'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <a href={SITE.phoneHref} className="hidden xl:inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-white transition-colors">
              <IconPhone className="w-4 h-4 text-blue-light" /> {SITE.phone}
            </a>
            <a href={wa('Bonjour Klin Studio, je souhaite un devis. Quelles sont vos disponibilités ?')} target="_blank" rel="noopener noreferrer" className="btn !min-h-[44px] !px-5 bg-[#25D366] text-black hover:bg-[#2fe474]">
              <IconWhatsApp className="w-5 h-5" /> Devis gratuit
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden md:ml-2 w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-40 bg-black pt-24 px-6 pb-28 flex flex-col overflow-y-auto lg:hidden">
          <ul className="flex flex-col">
            {links.map(({ label, to }) => (
              <li key={to} className="border-b border-white/10">
                <Link
                  to={to}
                  aria-current={pathname === to ? 'page' : undefined}
                  className={`flex items-center min-h-[56px] font-display text-2xl font-semibold ${pathname === to ? 'text-blue-light' : 'text-white'}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={wa('Bonjour Klin Studio, je souhaite un devis. Quelles sont vos disponibilités ?')} target="_blank" rel="noopener noreferrer" className="btn mt-8 !min-h-[56px] text-lg bg-[#25D366] text-black">
            <IconWhatsApp className="w-6 h-6" /> Devis sur WhatsApp
          </a>
          <a href={SITE.phoneHref} className="btn btn-ghost mt-3 !min-h-[56px] text-lg">
            <IconPhone className="w-5 h-5" /> {SITE.phone}
          </a>
        </div>
      )}
    </>
  )
}
