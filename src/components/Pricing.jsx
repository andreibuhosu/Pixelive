import { Check, ArrowUpRight } from 'lucide-react'
import { PRICING, SITE } from '../lib/site'
import { Container, SectionTag, Button } from './ui'
import Reveal from './Reveal'

export default function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <SectionTag>Pricing</SectionTag>
          </div>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Honest pricing,{' '}
            <span className="text-gradient">starts at {SITE.startingPrice}</span>.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Every project is different, so think of these as starting points. Tell
            us what you need and we'll send a clear, fixed quote — no surprises.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {PRICING.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-7 backdrop-blur ${
                  tier.featured
                    ? 'gradient-border bg-surface-2/80 shadow-[0_20px_60px_-20px_rgba(139,92,246,0.55)]'
                    : 'border border-white/10 bg-surface/40'
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[linear-gradient(100deg,#22d3ee,#8b5cf6,#d946ef)] px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}

                <h3 className="font-display text-lg font-semibold text-white">
                  {tier.name}
                </h3>
                <p className="mt-1 text-sm text-white/55">{tier.tagline}</p>

                <div className="mt-6 flex items-end gap-2">
                  <span className="font-display text-4xl font-bold text-white">
                    {tier.price}
                  </span>
                  <span className="pb-1 text-xs uppercase tracking-wider text-white/45">
                    {tier.cadence}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-white/70"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  href={SITE.formUrl}
                  variant={tier.featured ? 'primary' : 'ghost'}
                  className="mt-7 w-full"
                >
                  {tier.cta}
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-8 text-center text-sm text-white/45">
            Not sure which fits?{' '}
            <a
              href={`mailto:${SITE.email}`}
              className="text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              Email us
            </a>{' '}
            and we'll point you the right way.
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
