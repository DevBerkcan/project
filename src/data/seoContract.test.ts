import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getStaticRoutes, getIndexableRoutes, getPageMeta, buildSitemapXml, blogImagePath } from '../lib/pageSeo'
import { siteConfig } from '../lib/siteConfig'
import { buildLlmsTxt, buildLlmsFullTxt } from '../lib/llmsTxt'
import { workProjects, allServices } from './siteContent'
import { serviceDetails } from './serviceDetails'
import { blogPosts } from './blog'

const projectRoot = process.cwd()

describe('SEO contract', () => {
  it('keeps production metadata on the canonical domain', () => {
    const html = readFileSync(`${projectRoot}/index.html`, 'utf8')

    expect(html).toContain('<link rel="canonical" href="https://www.gentlegroup.de/"')
    expect(html).toContain('application/ld+json')
  })

  it('generates a sitemap covering every static route and project slug on the canonical domain', () => {
    const routes = getStaticRoutes()
    expect(routes).toContain('/projekte')
    for (const project of workProjects) {
      expect(routes).toContain(`/projekte/${project.slug}`)
    }
    for (const legalRoute of ['/impressum', '/datenschutz', '/barrierefreiheit']) {
      expect(routes).toContain(legalRoute)
    }
    expect(routes).not.toContain('/agb')
    expect(routes).toContain('/leistungsgebiet')
    expect(routes).toContain('/leistungen')
    expect(routes).toContain('/gentlesuite')
    for (const service of allServices) {
      expect(routes).toContain(`/leistungen/${service.slug}`)
      expect(serviceDetails[service.id], `missing detail content for ${service.id}`).toBeDefined()
    }
    expect(routes).toContain('/blog')
    for (const post of blogPosts) {
      expect(routes).toContain(`/blog/${post.slug}`)
    }

    const sitemap = buildSitemapXml(siteConfig.url, getIndexableRoutes())
    expect(sitemap).toContain('https://www.gentlegroup.de/projekte')
    expect(sitemap).not.toContain('127.0.0.1')
    expect(sitemap).not.toContain('vercel.app')
  })

  it('keeps noindex pages out of the sitemap', () => {
    const indexable = getIndexableRoutes()
    for (const route of getStaticRoutes()) {
      expect(indexable.includes(route), route).toBe(!getPageMeta(route).noindex)
    }
    expect(indexable).not.toContain('/barrierefreiheit')
  })

  it('gives every indexable page a unique title and description within SERP limits', () => {
    const metas = getIndexableRoutes().map((route) => ({ ...getPageMeta(route), route }))
    const problems = metas.flatMap((meta) => [
      ...(meta.title.length > 65 ? [`${meta.route}: title has ${meta.title.length} chars`] : []),
      // Article headlines may drop the suffix: Google shows the site name separately.
      ...(!meta.title.includes('Gentle Group Studios') && !meta.route.startsWith('/blog/') ? [`${meta.route}: title lacks brand (${meta.title})`] : []),
      ...(meta.description.length < 50 || meta.description.length > 155
        ? [`${meta.route}: description has ${meta.description.length} chars`]
        : []),
    ])
    expect(problems).toEqual([])
    expect(new Set(metas.map((meta) => meta.title)).size).toBe(metas.length)
    expect(new Set(metas.map((meta) => meta.description)).size).toBe(metas.length)
  })

  it('keeps local intent on the core service pages and full-sentence snippets (audit 2026-11-27)', () => {
    for (const id of ['software', 'web', 'ai', 'mobile', 'powerplatform']) {
      const detail = serviceDetails[id]
      expect(detail.seoTitle, id).toMatch(/Wuppertal|NRW/)
      expect(detail.lead, id).toMatch(/Wuppertal/)
    }
    const truncated = getIndexableRoutes()
      .filter((route) => route.startsWith('/blog/'))
      .filter((route) => getPageMeta(route).description.endsWith('…'))
    expect(truncated).toEqual([])
  })

  it('301-redirects every retired service URL to a live route', () => {
    const vercel = JSON.parse(readFileSync(`${projectRoot}/vercel.json`, 'utf8')) as {
      redirects: { source: string; destination: string; statusCode: number }[]
      rewrites?: unknown[]
    }
    const routes = getStaticRoutes()
    for (const oldId of ['software', 'web', 'ai', 'operations', 'mobile']) {
      const redirect = vercel.redirects.find((entry) => entry.source === `/leistungen/${oldId}`)
      expect(redirect, oldId).toBeDefined()
      expect(redirect!.statusCode).toBe(301)
      expect(routes).toContain(redirect!.destination)
    }
    // A catch-all rewrite would answer unknown URLs with 200 instead of 404.
    expect(vercel.rewrites ?? []).toEqual([])
  })

  it('301-redirects the 404 URLs reported by Search Console (2026-11-30) to live routes', () => {
    const vercel = JSON.parse(readFileSync(`${projectRoot}/vercel.json`, 'utf8')) as {
      redirects: { source: string; destination: string; statusCode: number }[]
    }
    const routes = getStaticRoutes()
    // Google reported both with a trailing slash. Vercel strips it first (308, trailingSlash: false)
    // and only then applies these rules, so sources with a trailing slash would never match.
    for (const source of ['/products/gentleaccess', '/blog/wartungsvertraege-webseiten']) {
      const redirect = vercel.redirects.find((entry) => entry.source === source)
      expect(redirect, source).toBeDefined()
      expect(redirect!.statusCode).toBe(301)
      expect(routes).toContain(redirect!.destination)
    }
    expect(vercel.redirects.filter((entry) => entry.source !== '/' && entry.source.endsWith('/'))).toEqual([])
  })

  it('covers the findings of the external audit (2026-11-09)', () => {
    const html = readFileSync(`${projectRoot}/index.html`, 'utf8')
    const app = readFileSync(`${projectRoot}/src/App.tsx`, 'utf8')
    const teamCards = readFileSync(`${projectRoot}/src/components/TeamCards.tsx`, 'utf8')

    // Social previews need a raster image.
    expect(html).toContain('og-default.png')
    expect(html).not.toContain('og-default.svg')
    // No third-party font request before consent.
    expect(html).not.toContain('fontshare')
    expect(readFileSync(`${projectRoot}/src/index.css`, 'utf8')).not.toContain('fontshare')
    // Skip link and manifest.
    expect(app).toContain('href="#main"')
    expect(html).toContain('site.webmanifest')
    // Team cards are always visible (the former photo stack hid cards with inert); nothing focusable may be aria-hidden.
    expect(teamCards).not.toContain('aria-hidden')
  })

  it('publishes an llms.txt profile with every indexable service', () => {
    const llms = buildLlmsTxt()
    expect(llms.startsWith('# Gentle Group Studios')).toBe(true)
    for (const service of allServices) {
      expect(llms).toContain(`${siteConfig.url}/leistungen/${service.slug}`)
    }
    expect(llms).toContain('Sitz: Wuppertal')
    expect(llms).not.toMatch(/d(?:ü|ue|u)sseldorf/i)
  })

  it('publishes a full-text llms-full.txt covering every service, case study and article (GEO)', () => {
    const full = buildLlmsFullTxt()
    expect(buildLlmsTxt()).toContain(`${siteConfig.url}/llms-full.txt`)
    for (const service of allServices) {
      expect(full).toContain(`${siteConfig.url}/leistungen/${service.slug}`)
      expect(full).toContain(serviceDetails[service.id].lead)
    }
    for (const project of workProjects) expect(full).toContain(project.result)
    for (const post of blogPosts) expect(full).toContain(`${siteConfig.url}/blog/${post.slug}`)
    expect(full).toContain('Erstgespräch: kostenlos')
  })

  it('describes the service catalogue and the free consultation in the organization schema', () => {
    const organization = getPageMeta('/').jsonLd[0] as {
      hasOfferCatalog: { itemListElement: unknown[] }
      makesOffer?: { price: string; priceCurrency: string }
    }
    expect(organization.hasOfferCatalog.itemListElement).toHaveLength(allServices.length)
    expect(organization.makesOffer).toMatchObject({ price: '0', priceCurrency: 'EUR' })
  })

  it('gives every blog post its own generated preview image (run scripts/generate-social-images.mjs)', () => {
    for (const post of blogPosts) {
      const meta = getPageMeta(`/blog/${post.slug}`)
      expect(meta.image?.url, post.slug).toBe(`${siteConfig.url}${blogImagePath(post.slug)}`)
      expect(existsSync(`${projectRoot}/public${blogImagePath(post.slug)}`), `missing image for ${post.slug}`).toBe(true)
    }
  })

  it('links only owner-confirmed social profiles from the organization schema', () => {
    const organization = getPageMeta('/').jsonLd[0] as { sameAs?: string[] }
    expect(organization.sameAs).toEqual([
      'https://www.instagram.com/gentlegroupstudios/',
      'https://www.linkedin.com/company/gentlegroupstudios/',
      'https://maps.google.com/?cid=896538338114558197',
      'https://clutch.co/profile/gentle-group-studios',
    ])
    // Every profile linked in the footer must also be a confirmed sameAs entry.
    expect(organization.sameAs).toEqual(expect.arrayContaining([siteConfig.instagram, siteConfig.linkedin]))
  })

  it('never reintroduces fabricated schema types (Review, AggregateRating, SearchAction)', () => {
    const pageSeoSource = readFileSync(`${projectRoot}/src/lib/pageSeo.ts`, 'utf8')

    for (const forbiddenType of ["'Review'", "'AggregateRating'", "'SearchAction'"]) {
      expect(pageSeoSource).not.toContain(forbiddenType)
    }
    // Person is allowed exactly once: the owner-approved founder from siteConfig.
    expect(pageSeoSource.match(/'@type': 'Person'/g) ?? []).toHaveLength(1)
    expect(pageSeoSource).toContain('siteConfig.founder.name')
  })

  it('does not reintroduce hash project URLs or legacy template labels', () => {
    const source = readFileSync(`${projectRoot}/src/sections/Works.tsx`, 'utf8')
    const footer = readFileSync(`${projectRoot}/src/sections/Footer.tsx`, 'utf8')

    expect(source).not.toContain('to="/projects"')
    expect(source).not.toContain('Selected Work')
    expect(source).not.toContain('Selected work')
    expect(footer).not.toContain('project-questionnaire')
    expect(footer).not.toContain('https://www.gentlegroup.de/impressum')
  })

  it('keeps internal legal/contact links on router <Link>, not full-page reloads', () => {
    const footer = readFileSync(`${projectRoot}/src/sections/Footer.tsx`, 'utf8')
    const hero = readFileSync(`${projectRoot}/src/sections/Hero.tsx`, 'utf8')

    expect(footer).not.toContain('siteConfig.url}/impressum')
    expect(footer).not.toContain('siteConfig.url}/datenschutz')
    expect(footer).not.toContain('routes.legal.agb')
    expect(footer).not.toContain('siteConfig.url}/barrierefreiheit')
    expect(footer).not.toContain('siteConfig.url}/projekt-starten')
    expect(hero).not.toContain('siteConfig.url}/projekt-starten')
  })

  it('allows every external script host from index.html in the Content Security Policy', () => {
    const vercel = JSON.parse(readFileSync(`${projectRoot}/vercel.json`, 'utf8')) as {
      headers: { source: string; headers: { key: string; value: string }[] }[]
    }
    const csp = vercel.headers
      .find((entry) => entry.source === '/(.*)')
      ?.headers.find((header) => /^Content-Security-Policy(-Report-Only)?$/.test(header.key))?.value
    expect(csp).toBeDefined()
    const scriptSrc = csp!
      .split(';')
      .map((directive) => directive.trim().split(/\s+/))
      .find(([name]) => name === 'script-src')!
      .slice(1)
    const ownHost = new URL(siteConfig.url).hostname
    const allowed = (host: string) =>
      (host === ownHost && scriptSrc.includes("'self'")) ||
      scriptSrc.some((source) =>
        source.startsWith('https://*.') ? host.endsWith(source.slice('https://*'.length)) : source === `https://${host}`,
      )

    const html = readFileSync(`${projectRoot}/index.html`, 'utf8')
    // Script tags only, without JSON-LD: their URLs are data, not loaded code.
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].filter(
      ([, attributes]) => !attributes.includes('application/ld+json'),
    )
    const hosts = new Set(
      scripts.flatMap(([tag]) => [...tag.matchAll(/https:\/\/([a-z0-9.-]+)/g)].map(([, host]) => host)),
    )
    expect(hosts.size).toBeGreaterThan(0)
    expect([...hosts].filter((host) => !allowed(host))).toEqual([])
  })

  it('keeps the privacy policy in line with the contact channels the site uses', () => {
    const privacy = readFileSync(`${projectRoot}/src/data/legal/privacy.html`, 'utf8')
    // Legal Cockpit exports still carry the former domain; the site uses the current address.
    expect(privacy).toContain(`E-Mail: ${siteConfig.email}`)
    expect(privacy).not.toContain('gentle-webdesign')
    // Hosts GentleHub, which stores the website check and its leads.
    expect(privacy).toContain('MonsterASP.NET s.r.o.<br />')
    // The site links WhatsApp and Google Calendar booking, so both need a section.
    expect(siteConfig.whatsapp).toMatch(/^https:\/\/wa\.me\//)
    expect(privacy).toContain('<h2>Kommunikation via WhatsApp</h2>')
    expect(privacy).toContain('<h2>Google Calendar</h2>')
    // Every tracker the consent banner can enable needs its own section.
    const html = readFileSync(`${projectRoot}/index.html`, 'utf8')
    const categories = [...html.matchAll(/data-cookiecategory="([^"]+)"/g)].map(([, category]) => category)
    expect(categories.length).toBeGreaterThan(0)
    const sections: Record<string, string> = {
      'Google Tag Manager': '<h3>Google Tag Manager</h3>',
      Microsoft: '<h3>Microsoft Clarity</h3>',
      'Google Analytics': '<h3>Google Analytics</h3>',
    }
    for (const category of categories) {
      expect(sections[category], `no privacy section mapped for consent category ${category}`).toBeDefined()
      expect(privacy).toContain(sections[category])
    }
  })
})
