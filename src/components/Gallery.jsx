import { useEffect, useRef, useState } from 'react'
import { slug } from '../data/catalog'
const names = [
  'Canapé d’angle beige chiné',
  'Canapé en U gris capitonné',
  'Canapé modulable beige',
  'Canapé convertible velours bordeaux',
  'Canapé panoramique gris clair',
  'Canapé d’angle gris',
  'Canapé convertible velours crème',
  'Chaise après',
  'Chaise avant',
]
const base = '/medias/chantiers/'
const file = (i) =>
  slug(names[i]).replace('d-angle', 'angle').replace('en-u', 'u')
export function Photo({ i, hero = false, style }) {
  return (
    <img
      style={style}
      loading={hero ? 'eager' : 'lazy'}
      width="1200"
      height={[3, 5, 7, 8].includes(i) ? 2132 : 1600}
      src={base + file(i) + '.jpg'}
      alt={names[i] + (i < 7 ? ' après nettoyage' : ' nettoyage')}
    />
  )
}
export function Compare({ auto = false }) {
  const [x, setX] = useState(50)
  const [touched, setTouched] = useState(false)
  useEffect(() => {
    if (!auto || touched || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return
    let frame, start
    const move = (t) => {
      start ??= t
      setX(50 + 42 * Math.sin((t - start) / 900))
      frame = requestAnimationFrame(move)
    }
    frame = requestAnimationFrame(move)
    return () => cancelAnimationFrame(frame)
  }, [auto, touched])
  // Le doigt ou la souris pilote le curseur depuis n'importe quel point de la photo.
  const drag = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    setX(Math.min(100, Math.max(0, ((e.clientX - box.left) / box.width) * 100)))
  }
  return (
    <figure
      className="compare"
      onPointerDown={(e) => {
        setTouched(true)
        e.currentTarget.setPointerCapture(e.pointerId)
        drag(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) drag(e)
      }}
    >
      <Photo i={7} hero={auto} />
      <Photo
        i={8}
        hero={auto}
        style={{ clipPath: 'inset(0 ' + (100 - x) + '% 0 0)' }} />
      <span style={{ left: x + '%' }}>↔</span>
      <input
        aria-label="Comparer la chaise avant et après nettoyage"
        type="range"
        min="0"
        max="100"
        value={x}
        onChange={(e) => {
          setTouched(true)
          setX(+e.target.value)
        }}
      />
      <figcaption>
        Avant <b>Après</b>
      </figcaption>
    </figure>
  )
}
function Clip({ name, path }) {
  const ref = useRef(null)
  useEffect(() => {
    const video = ref.current
    video.muted = true
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.controls = true
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => (video.controls = true))
        else video.pause()
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      width="720"
      height="1280"
      aria-label={name}
      muted
      loop
      playsInline
      preload="none"
      poster={path + '-poster.jpg'}
      src={path + '.mp4'}
      onClick={(e) =>
        e.target.paused ? e.target.play() : e.target.pause()
      }
    />
  )
}
export function Videos() {
  return (
    <section>
      <h2>Les canapés en vidéo</h2>
      <div className="clips">
        {names.slice(0, 5).map((name, i) => (
          <Clip key={name} name={name} path={base + 'video-' + file(i)} />
        ))}
      </div>
    </section>
  )
}
export function Gallery({ full }) {
  return (
    <>
      <section>
        <small>Nos réalisations</small>
        <h2>Du dossier à l’assise</h2>
        <p>
          {full
            ? 'Faites glisser le curseur sur la chaise pour comparer. Les canapés sont photographiés après nettoyage.'
            : 'Nos canapés, photographiés après nettoyage.'}
        </p>
        <div className="tiles photos">
          {full && <Compare />}
          {(full ? [0, 1, 2, 3, 4, 5, 6] : [0, 3, 2]).map((i) => (
            <Photo key={i} i={i} />
          ))}
        </div>
        {!full && <a href="/realisations">Toutes nos réalisations →</a>}
      </section>
      {full && <Videos />}
    </>
  )
}
