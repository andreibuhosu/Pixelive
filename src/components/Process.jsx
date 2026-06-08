import { PROCESS } from '../lib/site'
import { Container, SectionTag } from './ui'
import Reveal from './Reveal'

export default function Process() {
  return (
    <section id="process" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionTag>How it works</SectionTag>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple, friendly,{' '}
            <span className="text-gradient">no jargon</span>.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Four clear steps from first hello to a live site you're proud of.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((stage, i) => (
            <Reveal key={stage.step} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl border border-white/10 bg-surface/40 p-6 backdrop-blur">
                <div className="font-display text-5xl font-bold text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)]">
                  {stage.step}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                  {stage.description}
                </p>

                {/* connector line (desktop only, not on last) */}
                {i < PROCESS.length - 1 && (
                  <div className="absolute -right-2.5 top-12 hidden h-px w-5 bg-gradient-to-r from-white/20 to-transparent lg:block" />
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
