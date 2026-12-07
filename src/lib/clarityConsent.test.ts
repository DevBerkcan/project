import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CLARITY_CONSENT_CATEGORY, hasConsent } from './clarityConsent'

const html = readFileSync(`${process.cwd()}/index.html`, 'utf8')

describe('Microsoft Clarity consent gate', () => {
  it('loads Clarity only from an inert script bound to the consent category', () => {
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
    const clarityScripts = scripts.filter(([, , body]) => body.includes('clarity.ms'))
    expect(clarityScripts).toHaveLength(1)
    const [, attributes, body] = clarityScripts[0]
    expect(attributes).toContain('type="text/plain"')
    expect(attributes).toContain(`data-cookiecategory="${CLARITY_CONSENT_CATEGORY}"`)
    expect(body).toContain('"zpa0ndk1m6"')
    expect(body).toContain('analytics_Storage: "granted"')
    // Must sit before the consent script, which scans for gated scripts when it runs.
    expect(html.indexOf('clarity.ms')).toBeLessThan(html.indexOf('app.cockpit.legal/static/cookieconsent'))
    // The category must exist in the Legal Cockpit configuration.
    expect(html).toMatch(new RegExp(`data-cc-tools="[^"]*${CLARITY_CONSENT_CATEGORY}`))
  })

  it('reads the Legal Cockpit consent cookie in raw and URL-encoded form', () => {
    const value = JSON.stringify({ categories: ['necessary', 'Microsoft'] })
    expect(hasConsent('Microsoft', `foo=1; cc_cookie=${value}`)).toBe(true)
    expect(hasConsent('Microsoft', `cc_cookie=${encodeURIComponent(value)}`)).toBe(true)
    expect(hasConsent('Microsoft', `cc_cookie=${JSON.stringify({ categories: ['necessary'] })}`)).toBe(false)
    expect(hasConsent('Microsoft', 'cc_cookie=kaputt')).toBe(false)
    expect(hasConsent('Microsoft', '')).toBe(false)
  })

  it('masks the project inquiry page in recordings', () => {
    const page = readFileSync(`${process.cwd()}/src/pages/ProjectStartPage.tsx`, 'utf8')
    expect(page).toContain('data-clarity-mask="true"')
  })
})
