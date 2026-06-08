import { motion } from 'framer-motion'
import { ArrowUpRight, ArrowDown, Sparkles } from 'lucide-react'
import { SITE, STATS } from '../lib/site'
import { useScrollTo } from '../lib/useScrollTo'
import { Button } from './ui'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
}

export default function Hero() {
  const scrollTo = useScrollTo()

  return (
    <section id="top" className="relative flex min-h-screen items-center pt-28 pb-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* eyebrow */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/75 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-cyan" />
              {SITE.tagline}
            </span>
          </motion.div>

          {/* headline */}
          <motion.h1
            variants={item}
            className="mt-7 max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
          >
            We build websites
            <br className="hidden sm:block" /> that feel{' '}
            <span className="text-gradient">alive</span>.
          </motion.h1>

          {/* subhead */}
          <motion.p
            variants={item}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65 sm:text-xl"
          >
            Pixelive is a UK web studio crafting fast, beautiful websites, apps and
            AI-powered experiences. Bold design, smooth motion, real results —
            without the agency price tag.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Button href={SITE.formUrl} className="px-7 py-3.5 text-base">
              Start your project
              <ArrowUpRight className="h-4.5 w-4.5" />
            </Button>
            <Button
              variant="ghost"
              onClick={scrollTo('#pricing')}
              className="px-7 py-3.5 text-base"
            >
              See pricing
            </Button>
          </motion.div>

          {/* price reassurance */}
          <motion.p variants={item} className="mt-5 text-sm text-white/45">
            Websites from{' '}
            <span className="font-semibold text-white/80">{SITE.startingPrice}</span>{' '}
            · No obligation · UK based
          </motion.p>

          {/* stats strip */}
          <motion.div
            variants={item}
            className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 sm:grid-cols-4"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-ink/40 px-4 py-5 text-center backdrop-blur"
              >
                <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/50">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={scrollTo('#services')}
        aria-label="Scroll to services"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/70 md:flex"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  )
}
