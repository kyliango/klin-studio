import { Link } from 'react-router-dom'
import { useSEO } from '../hooks/useSEO'

export default function NotFound() {
  useSEO({ title: 'Page introuvable | Klin Studio', description: "Cette page n'existe pas.", noindex: true })
  return (
    <section className="pt-40 pb-32 text-center px-4">
      <p className="font-display text-7xl font-extrabold text-blue-light mb-4">404</p>
      <h1 className="font-display text-3xl font-bold mb-4">Page introuvable</h1>
      <p className="text-ink-soft mb-8">Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
    </section>
  )
}
