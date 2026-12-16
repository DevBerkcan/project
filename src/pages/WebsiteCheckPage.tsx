import { Link } from 'react-router'
import Footer from '../sections/Footer'
import FaqList from '../components/FaqList'
import WebsiteCheck from '../components/WebsiteCheck'
import { websiteCheckAreas, websiteCheckFaqs } from '../data/websiteCheckContent'
import { findService } from '../data/siteContent'
import { routes } from '../lib/routes'
import { trackEvent } from '../lib/analytics'

const webService = findService('web')

export default function WebsiteCheckPage() {
  return (
    <div className="grain bg-brand-dark text-brand-light min-h-screen">
      <main id="main" tabIndex={-1} className="px-6 md:px-10 pt-32 pb-28 md:pt-40">
        <nav aria-label="Brotkrumen" className="text-xs uppercase tracking-[0.2em] text-brand-light/60">
          <Link to={routes.home} className="hover:text-brand-primary">Start</Link>
          <span aria-hidden="true"> / </span>
          <span>Website-Check</span>
        </nav>
        <h1 lang="de" className="mt-10 max-w-5xl font-display font-semibold text-4xl sm:text-5xl md:text-[5vw] leading-[0.95] tracking-[-0.02em]">Wie gut ist Ihre Website? Kostenlos prüfen.</h1>
        <p className="mt-8 max-w-3xl text-xl leading-relaxed text-brand-light/80">Adresse eingeben und sofort sehen, wie Ihre Website bei Google, in KI-Antworten, auf dem Smartphone und bei der Barrierefreiheit abschneidet.</p>

        <WebsiteCheck />

        <section className="mt-28" aria-labelledby="check-areas">
          <h2 id="check-areas" className="font-display font-semibold text-3xl md:text-5xl leading-tight">Das prüfen wir.</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
            {websiteCheckAreas.map((area) => (
              <li key={area.heading} className="border-t border-brand-light/15 pt-8">
                <h3 className="font-display font-semibold text-2xl leading-tight">{area.heading}</h3>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-brand-light/75">{area.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-28 max-w-3xl" aria-labelledby="check-faq">
          <h2 id="check-faq" className="font-display font-semibold text-3xl md:text-4xl">Häufige Fragen</h2>
          <div className="mt-10">
            <FaqList items={websiteCheckFaqs} tone="dark" />
          </div>
        </section>

        <section className="mt-28 border-t border-brand-light/15 pt-12" aria-labelledby="check-cta">
          <h2 id="check-cta" className="max-w-4xl font-display font-semibold text-3xl md:text-5xl leading-tight">Lieber direkt sprechen?</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-light/75">Im kostenlosen Erstgespräch klären wir, ob eine Überarbeitung reicht oder ein Relaunch sinnvoll ist.</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={routes.projectStart} onClick={() => trackEvent('projectCtaClicked', { location: 'website-check' })} className="inline-flex rounded-full bg-brand-primary px-7 py-4 text-sm uppercase tracking-[0.14em] text-brand-dark transition-colors hover:bg-brand-secondary">Projekt besprechen ↗</Link>
            {webService && <Link to={routes.service(webService.slug)} className="inline-flex rounded-full border border-brand-light/20 px-6 py-4 text-xs uppercase tracking-[0.18em] transition-colors hover:border-brand-primary hover:text-brand-primary">{webService.title} →</Link>}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
