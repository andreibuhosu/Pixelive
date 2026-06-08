import { motion } from 'framer-motion'

/*
 * Fixed, full-screen ambient backdrop:
 *  - soft animated aurora blobs in the brand gradient
 *  - faint grid
 *  - a few floating "pixels" that nod to the logo
 * Sits behind everything (pointer-events: none).
 */
export default function Background() {
  const pixels = [
    { top: '18%', left: '12%', size: 10, delay: 0 },
    { top: '30%', left: '82%', size: 14, delay: 1.2 },
    { top: '62%', left: '8%', size: 8, delay: 0.6 },
    { top: '78%', left: '70%', size: 12, delay: 1.8 },
    { top: '12%', left: '55%', size: 6, delay: 0.9 },
    { top: '50%', left: '46%', size: 8, delay: 2.4 },
  ]

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-ink" />

      {/* aurora blobs */}
      <div className="absolute -top-40 -left-32 h-[42rem] w-[42rem] rounded-full bg-azure/25 blur-[140px] animate-aurora" />
      <div
        className="absolute top-1/3 -right-40 h-[40rem] w-[40rem] rounded-full bg-magenta/20 blur-[150px] animate-aurora"
        style={{ animationDelay: '4s' }}
      />
      <div
        className="absolute bottom-[-12rem] left-1/4 h-[36rem] w-[36rem] rounded-full bg-cyan/15 blur-[150px] animate-aurora"
        style={{ animationDelay: '8s' }}
      />

      {/* grid */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* floating pixels */}
      {pixels.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-[3px] bg-gradient-to-br from-cyan to-magenta opacity-40"
          style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
          animate={{ y: [0, -18, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{
            duration: 6,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* top + bottom fade to deepen the page edges */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </div>
  )
}
