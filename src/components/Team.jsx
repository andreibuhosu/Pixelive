import { TEAM, SITE } from '../lib/site'
import { Container, SectionTag } from './ui'
import Reveal from './Reveal'

export default function Team() {
  return (
    <section id="team" className="relative scroll-mt-24 py-24 sm:py-28">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionTag>Meet the team</SectionTag>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Small team,{' '}
            <span className="text-gradient">big care</span>.
          </h2>
          <p className="mt-4 text-lg text-white/60">
            You'll work directly with the people building your project — no
            account managers, no middlemen, no being passed around.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {TEAM.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.1}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-white/10 bg-surface/40 p-7 backdrop-blur transition-transform duration-300 hover:-translate-y-1.5 sm:flex-row sm:items-start sm:gap-6">
                {/* avatar */}
                <div className="relative mb-5 sm:mb-0">
                  <div
                    className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${person.accent} font-display text-3xl font-bold text-white shadow-lg`}
                  >
                    {person.initials}
                  </div>
                  <div
                    className={`absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br ${person.accent} opacity-40 blur-xl transition-opacity duration-300 group-hover:opacity-70`}
                  />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {person.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-cyan">
                    {person.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {person.blurb}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-8 text-sm text-white/45">
            Want to say hi?{' '}
            <a
              href={`mailto:${SITE.email}`}
              className="text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
            >
              {SITE.email}
            </a>
          </p>
        </Reveal>
      </Container>
    </section>
  )
}
