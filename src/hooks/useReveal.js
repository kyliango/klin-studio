import { useEffect } from 'react'

/** Fait apparaître les blocs au défilement. Sans JavaScript, tout reste visible. */
export default function useReveal(path) {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.classList.add('in')
        observer.unobserve(target)
      }
    })
    const selector = 'main h2, main .panel, main .tiles > *, main .clips > *, main .split > *, main .rate'
    for (const el of document.querySelectorAll(selector)) {
      // Ce qui est déjà à l'écran ne doit pas disparaître puis réapparaître.
      if (el.getBoundingClientRect().top < window.innerHeight) continue
      const index = [...el.parentElement.children].indexOf(el)
      el.style.setProperty('--delay', (index % 5) * 90 + 'ms')
      el.classList.add('reveal')
      observer.observe(el)
    }
    return () => observer.disconnect()
  }, [path])
}
