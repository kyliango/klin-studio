import { useState, useMemo } from 'react'
import { SITE, wa } from '../data/site'
import { IconWhatsApp, IconPhone, IconCheck } from './Icons'

const OPTIONS = {
  auto: {
    label: 'Voiture',
    title: 'Quelle formule ?',
    items: [
      { id: 'ess', label: 'Essentielle · 2h', price: 90, text: 'un nettoyage intérieur auto, formule Essentielle' },
      { id: 'prem', label: 'Premium · 3h', price: 120, text: 'un nettoyage intérieur auto, formule Premium' },
    ],
    extra: { label: '4×4, SUV ou 7 places', price: 15 },
  },
  canape: {
    label: 'Canapé',
    title: 'Quelle taille ?',
    items: [
      { id: 'f1', label: 'Fauteuil', price: 40, text: 'un nettoyage de fauteuil' },
      { id: 'c2', label: '2 places', price: 60, text: 'un nettoyage de canapé 2 places' },
      { id: 'c3', label: '3 places', price: 80, text: 'un nettoyage de canapé 3 places' },
      { id: 'ca', label: "D'angle", price: 110, text: "un nettoyage de canapé d'angle" },
      { id: 'cp', label: 'Panoramique / U', price: 140, text: 'un nettoyage de canapé panoramique' },
    ],
  },
  matelas: {
    label: 'Matelas',
    title: 'Quelle taille ?',
    items: [
      { id: 'm90', label: '90 cm', price: 40, text: 'un nettoyage de matelas 90 cm' },
      { id: 'm140', label: '140 cm', price: 60, text: 'un nettoyage de matelas 140 cm' },
      { id: 'm160', label: '160-200 cm', price: 80, text: 'un nettoyage de matelas 160-200 cm' },
    ],
  },
  tapis: {
    label: 'Tapis',
    title: 'Tapis',
    items: [{ id: 't', label: 'Selon la taille', price: 30, from: true, text: 'un nettoyage de tapis' }],
  },
  chantier: {
    label: 'Fin de chantier',
    title: 'Fin de chantier',
    items: [{ id: 'ch', label: 'Devis gratuit sur photos', price: null, text: 'un devis pour un nettoyage de fin de chantier' }],
  },
}

const pill = (active) =>
  `min-h-[44px] px-4 rounded-xl text-[15px] font-semibold border transition-colors cursor-pointer ${
    active ? 'bg-blue border-blue text-white' : 'bg-white/[0.04] border-white/15 text-ink-soft hover:border-white/40 hover:text-white'
  }`

/** Estimateur de prix → message WhatsApp pré-rempli. */
export default function Quote({ initial = 'auto', title = 'Votre prix en 20 secondes', className = '', wide = false }) {
  const [cat, setCat] = useState(initial)
  const [itemId, setItemId] = useState(OPTIONS[initial].items[0].id)
  const [big, setBig] = useState(false)
  const [city, setCity] = useState('')

  const opt = OPTIONS[cat]
  const item = opt.items.find((i) => i.id === itemId) || opt.items[0]

  const total = useMemo(() => {
    if (item.price == null) return null
    return item.price + (cat === 'auto' && big ? opt.extra.price : 0)
  }, [item, cat, big, opt])

  const pick = (c) => {
    setCat(c)
    setItemId(OPTIONS[c].items[0].id)
    setBig(false)
  }

  const message = [
    'Bonjour Klin Studio, je souhaite ' + item.text + (cat === 'auto' && big ? ' (4×4/SUV/7 places)' : '') + '.',
    total != null ? `Tarif indicatif : ${item.from ? 'dès ' : ''}${total}€.` : null,
    city.trim() ? `Ville : ${city.trim()}.` : null,
    'Quelles sont vos disponibilités ?',
  ].filter(Boolean).join(' ')

  return (
    <div className={`rounded-3xl border border-blue/30 bg-black/70 backdrop-blur-xl p-5 sm:p-7 w-full shadow-2xl shadow-blue/10 ${className}`}>
      <p className="font-display text-xl font-bold mb-1">{title}</p>
      <p className="text-ink-mute text-sm mb-5">Choisissez, on vous répond sur WhatsApp avec un créneau.</p>

      <div className={wide ? 'md:grid md:grid-cols-2 md:gap-8 lg:block' : ''}>
      <div>
      <div role="group" aria-label="Type de prestation" className="flex flex-wrap gap-2 mb-5">
        {Object.entries(OPTIONS).map(([k, v]) => (
          <button key={k} type="button" aria-pressed={cat === k} onClick={() => pick(k)} className={pill(cat === k)}>{v.label}</button>
        ))}
      </div>

      {opt.items.length > 1 && (
        <>
          <p className="text-sm font-semibold text-ink-soft mb-2">{opt.title}</p>
          <div role="group" aria-label={opt.title} className="flex flex-wrap gap-2 mb-4">
            {opt.items.map((i) => (
              <button key={i.id} type="button" aria-pressed={itemId === i.id} onClick={() => setItemId(i.id)} className={pill(itemId === i.id)}>{i.label}</button>
            ))}
          </div>
        </>
      )}

      {opt.extra && (
        <label className="flex items-center gap-3 min-h-[44px] mb-4 cursor-pointer text-[15px] text-ink-soft">
          <input type="checkbox" checked={big} onChange={(e) => setBig(e.target.checked)} className="w-5 h-5 accent-[#1E90FF]" />
          {opt.extra.label} <span className="text-ink-mute">(+{opt.extra.price}€)</span>
        </label>
      )}

      <label htmlFor={`city-${initial}`} className="block text-sm font-semibold text-ink-soft mb-2">Votre ville (facultatif)</label>
      <input
        id={`city-${initial}`}
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Courbevoie, Neuilly…"
        autoComplete="address-level2"
        className="w-full min-h-[48px] px-4 rounded-xl bg-white/[0.06] border border-white/15 text-white placeholder:text-ink-mute focus:border-blue-light outline-none mb-5"
      />

      </div>
      <div className="md:flex md:flex-col md:justify-end">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 mb-4 pt-4 border-t border-white/10">
        <div>
          <p className="text-sm text-ink-mute">Tarif indicatif</p>
          <p className="font-display text-4xl font-extrabold leading-none mt-1" aria-live="polite">
            {total == null ? 'Sur devis' : `${item.from ? 'Dès ' : ''}${total}€`}
          </p>
        </div>
        <p className="text-sm text-good flex items-center gap-1.5"><IconCheck className="w-4 h-4 flex-shrink-0" /> Déplacement offert jusqu'à 15 km</p>
      </div>

      <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="btn w-full !min-h-[56px] text-base bg-[#25D366] text-black hover:bg-[#2fe474] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#25D366]/25">
        <IconWhatsApp className="w-6 h-6" /> Recevoir mon créneau sur WhatsApp
      </a>
      <a href={SITE.phoneHref} className="mt-2 flex items-center justify-center gap-2 min-h-[44px] text-[15px] font-semibold text-ink-soft hover:text-white transition-colors">
        <IconPhone className="w-4 h-4 text-blue-light" /> ou appelez le {SITE.phone}
      </a>
      </div>
      </div>
    </div>
  )
}
