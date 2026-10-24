import { useRef, useEffect } from 'react'
import { useInView } from 'framer-motion'
import Section from './Section'
import { SITE } from '../data/site'
import { IconArrow } from './Icons'

export const REELS = ['reel-1', 'reel-2', 'reel-3', 'reel-4']

export function ReelCard({ name, n, className = '' }) {
  const ref = useRef(null)
  const videoRef = useRef(null)
  const visible = useInView(ref, { amount: 0.5 })

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (visible) v.play().catch(() => {})
    else v.pause()
  }, [visible])

  return (
    <div
      ref={ref}
      className={`relative rounded-[28px] overflow-hidden border-2 transition-colors duration-300 ${visible ? 'border-blue/60' : 'border-white/10'} ${className}`}
      style={{ aspectRatio: '9/16' }}
    >
      <video
        ref={videoRef}
        src={`/medias/opt/${name}.mp4`}
        poster={`/medias/opt/${name}.jpg`}
        muted loop playsInline preload="none"
        aria-label={`Intervention de nettoyage Klin Studio n°${n}`}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
    </div>
  )
}

const HOME_ITEMS = [
  { type: 'video', name: 'reel-auto' },
  { type: 'photo', src: '/medias/opt/canape-resultat.jpg' },
  ...REELS.map((name) => ({ type: 'video', name })),
]

export default function Reels() {
  return (
    <Section num="03" eyebrow="Avant / après" title={<>Le résultat,<br /><span className="text-blue-light">vous le voyez.</span></>} intro="Des interventions réelles chez nos clients à Courbevoie et dans les Hauts-de-Seine.">
      <div className="flex lg:grid lg:grid-cols-3 xl:grid-cols-6 gap-4 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-4 px-4 lg:mx-0 lg:px-0 scroll-px-4">
        {HOME_ITEMS.map((item, i) => (
          <div key={item.name || item.src} className="snap-center shrink-0 w-[68%] sm:w-[40%] md:w-[32%] lg:w-auto">
            {item.type === 'photo' ? (
              <img
                src={item.src} alt="Canapé nettoyé à domicile par Klin Studio, résultat après injection-extraction"
                loading="lazy" width="720" height="1280"
                className="w-full rounded-[28px] border-2 border-white/10 object-cover"
                style={{ aspectRatio: '9/16' }}
              />
            ) : (
              <ReelCard name={item.name} n={i + 1} />
            )}
          </div>
        ))}
      </div>
      <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-8 font-semibold text-blue-light hover:text-white min-h-[44px]">
        Plus de contenu sur @klinstudio.fr <IconArrow className="w-4 h-4" />
      </a>
    </Section>
  )
}
