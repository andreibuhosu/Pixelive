import { useCallback } from 'react'
import { useLenis } from 'lenis/react'

/*
 * Returns a click handler that smooth-scrolls to an in-page anchor
 * via Lenis (falls back to native scroll if Lenis isn't ready).
 */
export function useScrollTo() {
  const lenis = useLenis()

  return useCallback(
    (href) => (event) => {
      if (!href?.startsWith('#')) return
      event.preventDefault()
      const target = document.querySelector(href)
      if (!target) return

      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.25 })
      } else {
        target.scrollIntoView({ behavior: 'smooth' })
      }
    },
    [lenis],
  )
}
