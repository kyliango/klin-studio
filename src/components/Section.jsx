/** Cadre de section : numéro + eyebrow + titre, fond alterné. */
export default function Section({ id, num, eyebrow, title, intro, tone = 'base', children, className = '' }) {
  const bg = tone === 'alt' ? 'bg-surface' : tone === 'blue' ? 'bg-gradient-to-b from-[#0a1626] to-black' : 'bg-black'
  return (
    <section id={id} className={`${bg} py-14 sm:py-20 lg:py-28 scroll-mt-20 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {(eyebrow || title) && (
          <div className="mb-9 sm:mb-14 max-w-3xl">
            {eyebrow && (
              <p className="flex items-center gap-3 font-display text-sm font-semibold tracking-widest uppercase text-blue-light mb-4">
                {num && <span className="text-white/25 text-base">{num}</span>}
                <span className="w-8 h-px bg-blue" /> {eyebrow}
              </p>
            )}
            {title && <h2 className="font-display text-[2rem] sm:text-5xl lg:text-6xl font-extrabold leading-[1.08]">{title}</h2>}
            {intro && <p className="text-ink-soft text-lg sm:text-xl mt-5 max-w-2xl">{intro}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
