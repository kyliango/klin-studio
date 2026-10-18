/** Mobile : carrousel horizontal à accroche ; tablette+ : grille. */
export default function CardGrid({ children, cols = 'md:grid-cols-2 xl:grid-cols-3', className = '' }) {
  const items = Array.isArray(children) ? children : [children]
  return (
    <div>
      <div className={`flex md:grid ${cols} gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0 pt-6 pb-4 md:pb-0 scroll-px-4 ${className}`}>
        {items.map((c, i) => (
          <div key={i} className="snap-center shrink-0 w-[84%] sm:w-[62%] md:w-auto flex">{c}</div>
        ))}
      </div>
      <p className="md:hidden text-center text-sm text-ink-mute mt-2" aria-hidden="true">← Faites glisser pour voir les autres →</p>
    </div>
  )
}
