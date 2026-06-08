const WORDS = [
  'Websites',
  'Web Apps',
  'AI Integration',
  'SEO & Growth',
  'Branding',
  'E-commerce',
  'Dashboards',
  'Automation',
]

export default function Marquee() {
  // duplicate the list so the loop is seamless
  const items = [...WORDS, ...WORDS]

  return (
    <section className="relative border-y border-white/10 bg-white/[0.02] py-6">
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10">
          {items.map((word, i) => (
            <div key={i} className="flex shrink-0 items-center gap-10">
              <span className="font-display text-xl font-medium text-white/55 sm:text-2xl">
                {word}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan to-magenta" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
