import { useState } from 'react'
import { FAQS } from '../data/site'

function Item({ item, id }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-white/10 last:border-0">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={`faq-${id}`}
          className="w-full flex items-center justify-between gap-4 min-h-[64px] py-4 text-left cursor-pointer"
        >
          <span className="font-display text-base sm:text-lg font-semibold leading-snug">{item.q}</span>
          <span aria-hidden="true" className={`text-blue-light text-3xl leading-none flex-shrink-0 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}>+</span>
        </button>
      </h3>
      <div id={`faq-${id}`} hidden={!open} className="pb-6 -mt-1">
        <p className="text-ink-soft leading-relaxed max-w-3xl">{item.a}</p>
      </div>
    </div>
  )
}

export default function FAQ({ items = FAQS, title = 'Vos questions, nos réponses.' }) {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <span className="eyebrow mb-4"><span className="w-8 h-px bg-blue" /> Questions fréquentes</span>
        <h2 className="font-display text-[2rem] sm:text-5xl lg:text-6xl font-extrabold mb-9 sm:mb-12 leading-[1.08]">{title}</h2>
        <div className="bg-surface-2 border border-white/10 rounded-2xl px-5 sm:px-8">
          {items.map((item, i) => <Item key={item.q} item={item} id={i} />)}
        </div>
      </div>
    </section>
  )
}
