import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar          from './components/Navbar'
import Footer          from './components/Footer'
import WhatsAppButton  from './components/WhatsAppButton'
import StickyCTA       from './components/StickyCTA'
import NotFound        from './pages/NotFound'
import Home            from './pages/Home'
import Prestations     from './pages/Prestations'
import Realisations    from './pages/Realisations'
import Contact         from './pages/Contact'
import Auto            from './pages/Auto'
import Textile         from './pages/Textile'
import NettoyageAutoCourbevoie         from './pages/seo/NettoyageAutoCourbevoie'
import NettoyageCanapeCourbevoie       from './pages/seo/NettoyageCanapeCourbevoie'
import NettoyageMatelasCourbevoie      from './pages/seo/NettoyageMatelasCourbevoie'
import NettoyageFinChantierCourbevoie  from './pages/seo/NettoyageFinChantierCourbevoie'

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.25 } },
}

function AnimatedRoutes() {
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Routes location={location}>
          <Route path="/"             element={<Home />} />
          <Route path="/prestations"  element={<Prestations />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/contact"      element={<Contact />} />
          <Route path="/auto"         element={<Auto />} />
          <Route path="/textile"      element={<Textile />} />
          <Route path="/nettoyage-auto-domicile-courbevoie"        element={<NettoyageAutoCourbevoie />} />
          <Route path="/nettoyage-canape-domicile-courbevoie"      element={<NettoyageCanapeCourbevoie />} />
          <Route path="/nettoyage-matelas-domicile-courbevoie"     element={<NettoyageMatelasCourbevoie />} />
          <Route path="/nettoyage-fin-de-chantier-courbevoie"      element={<NettoyageFinChantierCourbevoie />} />
          {/* Fallback */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-white flex flex-col">
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-blue focus:text-white focus:px-4 focus:py-2 focus:rounded-lg">Aller au contenu</a>
        <Navbar />
        <main id="contenu" className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
        <WhatsAppButton />
        <StickyCTA />
      </div>
    </BrowserRouter>
  )
}
