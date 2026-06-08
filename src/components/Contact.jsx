import { Mail, ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { SITE } from '../lib/site'
import { Container, Button } from './ui'
import Reveal from './Reveal'

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal>
          <div className="gradient-border relative overflow-hidden rounded-[2rem] bg-surface-2/70 px-6 py-14 backdrop-blur sm:px-12 sm:py-16">
            {/* glow */}
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet/30 blur-[120px]" />

            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Let's build something{' '}
                <span className="text-gradient">alive</span>.
              </h2>
              <p className="mt-4 text-lg text-white/65">
                Tell us about your project in the quick form — it takes two minutes.
                We'll get back to you within one working day with ideas and a clear
                quote.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button href={SITE.formUrl} className="px-7 py-3.5 text-base">
                  Fill out the project form
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </Button>
                <Button
                  href={`mailto:${SITE.email}`}
                  variant="ghost"
                  className="px-7 py-3.5 text-base"
                >
                  <Mail className="h-4.5 w-4.5" />
                  {SITE.email}
                </Button>
              </div>

              {/* quick facts */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/55">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-cyan" />
                  Reply within 1 working day
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-cyan" />
                  {SITE.location}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
