import { useState } from 'react'
import { services, promo } from '../data/catalog'
import { wa } from '../data/site'
const items = services.flatMap((s) =>
  s.prices.map(([label, price, prefix = '']) => ({
    label,
    price,
    prefix,
    id: s.id,
    textile: s.textile,
  })),
)
function Options({ second }) {
  return items.map((i, n) =>
    second && !i.textile ? null : (
      <option key={i.label} value={n}>
        {i.label} · {i.price ? i.prefix + i.price + ' €' : 'Sur devis'}
      </option>
    ),
  )
}
export default function Quote({ page }) {
  const [first, setFirst] = useState(
    Math.max(
      0,
      items.findIndex((i) => i.id === page.id),
    ),
  )
  const [second, setSecond] = useState('')
  const [big, setBig] = useState(false)
  const a = items[first],
    b = a.textile && items[second]
  function send(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      'Bonjour Klin Studio, je souhaite un devis.',
      data.get('name') + ' à ' + data.get('city'),
      a.label +
        (a.id === 'auto' && big ? ' (4×4, SUV ou 7 places)' : '') +
        (b ? ' + ' + b.label : ''),
      data.get('message'),
      data.get('urgent') && 'Demande urgente',
    ]
      .filter(Boolean)
      .join('\n')
    window.location.assign(wa(message))
  }
  return (
    <section id="devis" className="split">
      <div>
        <small>Votre devis</small>
        <h2>Que souhaitez-vous faire nettoyer ?</h2>
        <p>{promo}</p>
        <p>
          Ajoutez une vue d’ensemble et une photo des taches dans WhatsApp après
          ouverture du message. Vous pourrez le relire avant l’envoi.
        </p>
        <a href="/confidentialite">Vos données →</a>
      </div>
      <form onSubmit={send} className="panel grid gap-4">
        <div className="grid sm:grid-cols-2 gap-3">
          <label>
            Nom
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Ville
            <input name="city" defaultValue={page.city} required />
          </label>
        </div>
        <label>
          Article ou prestation
          <select
            value={first}
            onChange={(e) => {
              setFirst(e.target.value)
              setBig(false)
              setSecond('')
            }}
          >
            <Options />
          </select>
        </label>
        {a.textile && (
          <label>
            Deuxième article textile
            <select value={second} onChange={(e) => setSecond(e.target.value)}>
              <option value="">Aucun</option>
              <Options second />
            </select>
          </label>
        )}
        {a.id === 'auto' && (
          <label>
            <input
              type="checkbox"
              checked={big}
              onChange={(e) => setBig(e.target.checked)}
            />{' '}
            4×4, SUV ou 7 places (+15 €)
          </label>
        )}
        <label>
          Message
          <textarea
            name="message"
            rows="2"
            placeholder="Dimensions, matière, disponibilités…"
          />
        </label>
        <label>
          <input type="checkbox" name="urgent" /> Demande urgente (facultatif)
        </label>
        <button className="btn btn-primary">Continuer sur WhatsApp →</button>
      </form>
    </section>
  )
}
