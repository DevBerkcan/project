import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { CONSENT_CATEGORIES, hasConsent } from './consent'

const html = readFileSync(`${process.cwd()}/index.html`, 'utf8')
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].map(([, attributes, body]) => ({ attributes, body }))
const consentScriptIndex = html.indexOf('app.cockpit.legal/static/cookieconsent')

function gatedScript(marker: string) {
  const matches = scripts.filter((script) => script.body.includes(marker))
  expect(matches, marker).toHaveLength(1)
  return matches[0]
}

describe('consent-gated third-party scripts', () => {
  it('loads Microsoft Clarity only from an inert script bound to its consent category', () => {
    const { attributes, body } = gatedScript('clarity.ms')
    expect(attributes).toContain('type="text/plain"')
    expect(attributes).toContain(`data-cookiecategory="${CONSENT_CATEGORIES.clarity}"`)
    expect(body).toContain('"zpa0ndk1m6"')
    expect(body).toContain('analytics_Storage: "granted"')
    expect(html.indexOf('clarity.ms')).toBeLessThan(consentScriptIndex)
  })

  it('loads Google Tag Manager only from an inert script bound to its consent category', () => {
    const { attributes, body } = gatedScript('googletagmanager.com')
    expect(attributes).toContain('type="text/plain"')
    expect(attributes).toContain(`data-cookiecategory="${CONSENT_CATEGORIES.tagManager}"`)
    expect(body).toContain("'GTM-N7R22NPX'")
    // Consent Mode is updated before the container starts.
    expect(body.indexOf('ggApplyConsent()')).toBeLessThan(body.indexOf('gtm.start'))
    expect(html.indexOf('googletagmanager.com')).toBeLessThan(consentScriptIndex)
    // The <noscript> iframe would load the container without consent.
    for (const [, block] of html.matchAll(/<noscript>([\s\S]*?)<\/noscript>/g)) expect(block).not.toContain('googletagmanager')
  })

  it('sets Google Consent Mode v2 defaults to denied before any tag can load', () => {
    const defaults = gatedScript('"consent", "default"')
    expect(defaults.attributes).not.toContain('text/plain')
    for (const signal of ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage']) {
      expect(defaults.body).toMatch(new RegExp(`${signal}: "denied"`))
    }
    // Analytics follows its own category; ads stay denied until a Google Ads category exists.
    expect(defaults.body).toContain(`indexOf("${CONSENT_CATEGORIES.analytics}")`)
    expect(defaults.body).not.toMatch(/ad_storage: granted|ad_storage: "granted"/)
    expect(html.indexOf('"consent", "default"')).toBeLessThan(html.indexOf('googletagmanager.com'))
  })

  it('only uses categories that exist in the Legal Cockpit configuration', () => {
    const tools = html.match(/data-cc-tools="([^"]*)"/)?.[1].split(',') ?? []
    for (const category of Object.values(CONSENT_CATEGORIES)) expect(tools).toContain(category)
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
