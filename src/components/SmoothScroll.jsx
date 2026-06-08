import { ReactLenis } from 'lenis/react'

/*
 * Wraps the whole app in Lenis smooth scrolling.
 * `root` makes Lenis hijack the window scroll.
 */
export default function SmoothScroll({ children }) {
  return (
    <ReactLenis
      root
      options={{
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      }}
    >
      {children}
    </ReactLenis>
  )
}
