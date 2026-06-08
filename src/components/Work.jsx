import { motion } from 'framer-motion'
import { Lock, ArrowUpRight } from 'lucide-react'
import { SITE } from '../lib/site'
import { Container, SectionTag, Button } from './ui'
import Reveal from './Reveal'

// Placeholder cards — swap these out for real case studies later.
const TEASERS = [
  { tag: 'Coming soon', accent: 'from-cyan/30 to-azure/10' },
  { tag: 'Coming soon', accent: 'from-violet/30 to-azure/10' },
  { tag: 'Coming soon', accent: 'from-magenta/30 to-violet/10' },
]

export default function Work() {
  return (
    <section id="work" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionTag>Our work</SectionTag>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Fresh studio,{' '}
            <span className="text-gradient">first projects loading</span>.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            We're a new studio, which means our portfolio is just getting started —
            and there's a spot reserved for you. Early clients get extra love (and
            a great rate).
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TEASERS.map((teaser, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div
                className={`group relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${teaser.accent}`}
              >
                {/* faux browser chrome */}
                <div className="absolute left-4 top-4 flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>

                {/* shimmer skeleton */}
                <div className="absolute inset-x-6 bottom-6 space-y-2.5">
                  <div className="h-2.5 w-2/3 rounded-full bg-white/15" />
                  <div className="h-2.5 w-1/2 rounded-full bg-white/10" />
                  <div className="h-2.5 w-3/4 rounded-full bg-white/10" />
                </div>

                <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-ink/40 backdrop-blur">
                    <Lock className="h-5 w-5 text-white/70" />
                  </div>
                  <span className="rounded-full border border-white/15 bg-ink/40 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/70 backdrop-blur">
                    {teaser.tag}
                  </span>
                </div>

                {/* moving shimmer overlay */}
                <motion.div
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.4,
                  }}
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-surface/40 p-8 text-center backdrop-blur sm:flex-row sm:justify-between sm:text-left">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Want to be our featured first project?
              </h3>
              <p className="mt-1 text-sm text-white/55">
                Founding clients get our full attention and a launch-day rate.
              </p>
            </div>
            <Button href={SITE.formUrl} className="shrink-0">
              Claim your spot
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
