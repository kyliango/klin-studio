import { SITE } from '../data/site'
import { IconStar } from './Icons'

const items = [
  { big: '4,9/5', small: 'Note Google', href: SITE.googleMaps, stars: true },
  { big: '48h', small: 'Délai d\'intervention' },
  { big: '7j/7', small: '8h – 20h' },
  { big: '0€', small: 'Acompte demandé' },
]

export default function TrustBar() {
  return (
    <div className="bg-blue-dark">
      <ul className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-4">
        {items.map((it) => {
          const inner = (
            <>
              <span className="flex items-center gap-2 font-display text-3xl sm:text-4xl font-extrabold text-white leading-none">
                {it.big}
                {it.stars && <IconStar className="w-6 h-6 text-yellow-300" />}
              </span>
              <span className="text-white/90 text-[15px] mt-1.5 block">{it.small}</span>
            </>
          )
          return (
            <li key={it.small}>
              {it.href ? <a href={it.href} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90">{inner}</a> : inner}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
