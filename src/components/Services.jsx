import { Globe, AppWindow, Sparkles, TrendingUp, Check } from 'lucide-react'
import { SERVICES } from '../lib/site'
import { Container, SectionTag } from './ui'
import Reveal from './Reveal'

const ICONS = { Globe, AppWindow, Sparkles, TrendingUp }

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionTag>What we do</SectionTag>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Everything you need to{' '}
            <span className="text-gradient">show up online</span>.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            From your first website to AI-powered features, we handle the lot — so
            you can focus on running your business.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Globe
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <article className="group gradient-border relative flex h-full flex-col rounded-2xl bg-surface/60 p-6 backdrop-blur transition-transform duration-300 hover:-translate-y-1.5">
                  {/* hover glow */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan/20 to-magenta/20 ring-1 ring-white/10">
                      <Icon className="h-6 w-6 text-white" />
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 text-sm text-white/70"
                        >
                          <Check className="h-4 w-4 shrink-0 text-cyan" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
