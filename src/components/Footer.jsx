import { Mail } from 'lucide-react'
import { NAV_LINKS, SITE } from '../lib/site'
import { useScrollTo } from '../lib/useScrollTo'
import { Container } from './ui'

export default function Footer() {
  const scrollTo = useScrollTo()
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/10 py-14">
      <Container>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          {/* brand */}
          <div className="max-w-sm">
            <a
              href="#top"
              onClick={scrollTo('#top')}
              className="flex items-center gap-2.5"
            >
              <img
                src="/brand/pixelive-dark.png"
                alt="Pixelive"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <span className="font-display text-lg font-semibold text-white">
                Pixe<span className="text-gradient">live</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              A UK web studio building fast, beautiful websites, apps and
              AI-powered experiences. Websites from {SITE.startingPrice}.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              {SITE.email}
            </a>
          </div>

          {/* nav */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Explore
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={scrollTo(link.href)}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with care in the {SITE.location}.</p>
        </div>
      </Container>
    </footer>
  )
}
