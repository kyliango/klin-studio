export default function PageHeader({ eyebrow, title, accent, intro, children }) {
  return (
    <header className="relative overflow-hidden bg-black pt-28 pb-10 sm:pt-36 sm:pb-20">
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 70% 80% at 15% 0%, rgba(30,144,255,0.2) 0%, transparent 65%)' }} />
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(30,144,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(30,144,255,0.07) 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: 'linear-gradient(to bottom, black, transparent)' }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <p className="flex items-center gap-3 font-display text-sm font-semibold tracking-widest uppercase text-blue-light mb-5">
          <span className="w-8 h-px bg-blue" /> {eyebrow}
        </p>
        <h1 className="font-display text-[2.5rem] sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] max-w-4xl">
          {title} {accent && <span className="text-blue-light">{accent}</span>}
        </h1>
        {intro && <p className="text-ink-soft text-lg sm:text-xl mt-6 max-w-2xl leading-relaxed">{intro}</p>}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </header>
  )
}
