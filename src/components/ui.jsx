import { motion } from 'framer-motion'

/* Centered max-width container */
export function Container({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  )
}

/* Small pill label that sits above section headings */
export function SectionTag({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/70 backdrop-blur">
      <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan to-magenta" />
      {children}
    </span>
  )
}

/*
 * Button — renders an <a> when `href` is given, otherwise a <button>.
 * variants: primary (gradient), ghost (outline), soft (subtle fill)
 */
export function Button({
  href,
  variant = 'primary',
  className = '',
  children,
  ...props
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink'

  const variants = {
    primary:
      'text-white shadow-[0_8px_30px_-8px_rgba(139,92,246,0.6)] bg-[linear-gradient(100deg,#22d3ee,#4f7cff,#8b5cf6,#d946ef)] bg-[length:200%_auto] hover:bg-[position:right_center]',
    ghost:
      'text-white/90 border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/25 backdrop-blur',
    soft: 'text-white/90 bg-white/5 hover:bg-white/10',
  }

  const cls = `${base} ${variants[variant]} ${className}`
  const motionProps = {
    whileHover: { scale: 1.035 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 22 },
  }

  if (href) {
    const external = href.startsWith('http')
    return (
      <motion.a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button className={cls} {...motionProps} {...props}>
      {children}
    </motion.button>
  )
}
