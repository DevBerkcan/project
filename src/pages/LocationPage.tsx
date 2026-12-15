import Footer from '../sections/Footer'
import { Link, useParams } from 'react-router'
import { findLocation, locations } from '../data/locations'
import { findService, workProjects } from '../data/siteContent'
import { blogPosts } from '../data/blog'
import { siteConfig } from '../lib/siteConfig'
import { routes } from '../lib/routes'
import { trackEvent } from '../lib/analytics'
import FaqList from '../components/FaqList'
import RichText from '../components/RichText'
import NotFoundPage from './NotFoundPage'

export default function LocationPage() {
  const { slug } = useParams()
  const location = slug ? findLocation(slug) : undefined
  if (!location) return <NotFoundPage />

  const services = location.serviceIds
    .map((id) => findService(id))
    .filter((service): service is NonNullable<typeof service> => Boolean(service))
  const projects = location.projectSlugs
    .map((projectSlug) => workProjects.find((project) => project.slug === projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project))
  const posts = location.postSlugs
    .map((postSlug) => blogPosts.find((post) => post.slug === postSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post))
  const nearby = location.nearby
    .map((nearbySlug) => locations.find((item) => item.slug === nearbySlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))

  return (
    <div className="grain bg-brand-dark text-brand-light min-h-screen">
      <main id="main" tabIndex={-1} className="px-6 md:px-10 pt-40 pb-28 md:pt-52">
        <nav aria-label="Brotkrumen" className="text-xs uppercase tracking-[0.2em] text-brand-light/60">
          <Link to={routes.home} className="hover:text-brand-primary">Start</Link>
          <span aria-hidden="true"> / </span>
          <Link to={routes.region} className="hover:text-brand-primary">Leistungsgebiet</Link>
          <span aria-hidden="true"> / </span>
          <span>{location.name}</span>
        </nav>
        <p className="mt-16 text-xs uppercase tracking-[0.25em] text-brand-primary">Leistungsgebiet — {location.name}</p>
        <h1 lang="de" className="mt-6 max-w-6xl font-display font-semibold text-4xl sm:text-5xl md:text-[6vw] leading-[0.95] tracking-[-0.02em] hyphens-auto break-words">{location.h1}</h1>
        <p className="mt-10 max-w-3xl text-xl md:text-2xl leading-relaxed text-brand-light/80">{location.lead}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link to={routes.projectStart} onClick={() => trackEvent('projectCtaClicked', { location: `location-${location.slug}` })} className="inline-flex rounded-full bg-brand-primary px-7 py-4 text-sm uppercase tracking-[0.14em] text-brand-dark transition-colors hover:bg-brand-secondary">Projekt besprechen ↗</Link>
          <a href="#vorhaben" className="inline-flex rounded-full border border-brand-light/20 px-6 py-4 text-xs uppercase tracking-[0.18em] transition-colors hover:border-brand-primary hover:text-brand-primary">Typische Vorhaben ↓</a>
        </div>

        <section className="mt-28 grid gap-12 lg:grid-cols-12" aria-labelledby="location-context">
          <div className="lg:col-span-7">
            <h2 id="location-context" className="font-display font-semibold text-3xl md:text-5xl leading-tight">{location.contextHeading}</h2>
            {location.context.map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-light/75"><RichText text={paragraph} /></p>
            ))}
          </div>
          <aside className="lg:col-span-5 border-t border-brand-light/15 pt-8" aria-labelledby="location-collaboration">
            <h2 id="location-collaboration" className="text-xs uppercase tracking-[0.2em] text-brand-light/60">Zusammenarbeit von Wuppertal aus</h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-light/80">{location.proximity}</p>
            <address className="mt-8 not-italic leading-relaxed text-brand-light/85">
              {siteConfig.name}<br />
              {siteConfig.location.streetAddress}<br />
              {siteConfig.location.postalCode} {siteConfig.location.locality}
            </address>
          </aside>
        </section>

        <section id="vorhaben" className="mt-28 scroll-mt-28" aria-labelledby="location-focus">
          <h2 id="location-focus" className="max-w-5xl font-display font-semibold text-3xl md:text-5xl leading-tight">{location.focusHeading}</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-3">
            {location.focus.map((item) => (
              <li key={item.heading} className="border-t border-brand-light/15 pt-8">
                <h3 className="font-display font-semibold text-2xl md:text-3xl leading-tight">{item.heading}</h3>
                <p className="mt-4 text-lg leading-relaxed text-brand-light/75"><RichText text={item.text} /></p>
              </li>
            ))}
          </ul>
        </section>

        {projects.length > 0 && (
          <section className="mt-28" aria-labelledby="location-work">
            <h2 id="location-work" className="font-display font-semibold text-3xl md:text-5xl leading-tight">Beispiele aus unserer Arbeit.</h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-light/75">Veröffentlichte Fallstudien mit Ausgangslage, Lösung und Ergebnis – als Einblick, wie wir vergleichbare Vorhaben umsetzen.</p>
            <ul className="mt-10 grid gap-px bg-brand-light/15 lg:grid-cols-2">
              {projects.map((project) => (
                <li key={project.slug} className="bg-brand-dark p-6 md:p-8">
                  <Link to={routes.project(project.slug)} className="group block">
                    <span className="text-xs uppercase tracking-[0.2em] text-brand-light/60">{project.industry} · {project.year}</span>
                    <span className="mt-3 block font-display font-semibold text-2xl md:text-3xl leading-tight transition-colors group-hover:text-brand-primary">{project.title} →</span>
                    <span className="mt-4 block text-lg leading-relaxed text-brand-light/75">{project.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-28 border-t border-brand-light/15 pt-12" aria-labelledby="location-cta">
          <h2 id="location-cta" className="max-w-4xl font-display font-semibold text-3xl md:text-5xl leading-tight">Ihr Vorhaben in {location.name} besprechen.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-brand-light/75">Im kostenlosen Erstgespräch per Video oder Telefon klären wir Ziel, Ausgangslage und Rahmen Ihres Vorhabens – und ob ein Termin bei Ihnen vor Ort sinnvoll ist.</p>
          <Link to={routes.projectStart} onClick={() => trackEvent('projectCtaClicked', { location: `location-${location.slug}-end` })} className="mt-8 inline-flex rounded-full bg-brand-primary px-7 py-4 text-sm uppercase tracking-[0.14em] text-brand-dark transition-colors hover:bg-brand-secondary">Kostenloses Erstgespräch anfragen ↗</Link>
        </section>

        <section className="mt-28 grid gap-12 lg:grid-cols-2" aria-label="Passende Leistungen und Fachartikel">
          <div className="border-t border-brand-light/15 pt-8">
            <h2 className="text-xs uppercase tracking-[0.2em] text-brand-light/60">Passende Leistungen</h2>
            <ul className="mt-6 space-y-3">
              {services.map((service) => (
                <li key={service.id}><Link to={routes.service(service.slug)} className="font-display font-semibold text-xl md:text-2xl hover:text-brand-primary transition-colors">{service.title} →</Link></li>
              ))}
            </ul>
          </div>
          <div className="border-t border-brand-light/15 pt-8">
            <h2 className="text-xs uppercase tracking-[0.2em] text-brand-light/60">Fachartikel</h2>
            <ul className="mt-6 space-y-3">
              {posts.map((post) => (
                <li key={post.slug}><Link to={routes.post(post.slug)} className="font-display font-semibold text-xl md:text-2xl hover:text-brand-primary transition-colors">{post.title} →</Link></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-28 max-w-3xl" aria-labelledby="location-faq">
          <h2 id="location-faq" className="font-display font-semibold text-3xl md:text-4xl">Häufige Fragen</h2>
          <div className="mt-10">
            <FaqList items={location.faqs} tone="dark" />
          </div>
        </section>

        <nav className="mt-28 border-t border-brand-light/15 pt-8" aria-label="Weitere Orte im Leistungsgebiet">
          <h2 className="text-xs uppercase tracking-[0.2em] text-brand-light/60">Weitere Orte im Leistungsgebiet</h2>
          <ul className="mt-6 flex flex-wrap gap-3">
            {nearby.map((item) => (
              <li key={item.slug}>
                <Link to={routes.location(item.slug)} className="inline-flex rounded-full border border-brand-light/20 px-5 py-3 text-sm text-brand-light/85 transition-colors hover:border-brand-primary hover:text-brand-primary">{item.name}</Link>
              </li>
            ))}
            <li>
              <Link to={routes.region} className="inline-flex rounded-full border border-brand-light/20 px-5 py-3 text-sm text-brand-light/85 transition-colors hover:border-brand-primary hover:text-brand-primary">Wuppertal & NRW</Link>
            </li>
          </ul>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
