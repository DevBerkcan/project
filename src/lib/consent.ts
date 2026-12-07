// Third-party trackers are loaded only by consent-gated scripts in index.html
// (`type="text/plain"` plus a Legal Cockpit category), which Legal Cockpit activates
// after consent. Legal Cockpit only deletes cookies on revocation, which does not stop
// a tracker that is already running. This module reacts to changes in the consent
// dialogs: it updates Google Consent Mode and reloads the page when a running tracker
// lost its consent.

export const CONSENT_CATEGORIES = {
  clarity: 'Microsoft',
  tagManager: 'Google Tag Manager',
  analytics: 'Google Analytics',
} as const

type ClarityFn = (...args: unknown[]) => void

declare global {
  interface Window {
    clarity?: ClarityFn
    dataLayer?: unknown[]
    /** Set by the consent-gated Clarity script once it has run. */
    ggClarityActive?: boolean
    /** Set by the consent-gated Google Tag Manager script once it has run. */
    ggGtmActive?: boolean
    /** Defined inline in index.html: pushes the Consent Mode update for the stored categories. */
    ggApplyConsent?: () => void
  }
}

/** Reads the categories stored by Legal Cockpit (cookieconsent v2, cookie `cc_cookie`). */
export function hasConsent(category: string, cookies: string = document.cookie): boolean {
  const entry = cookies.split(/;\s*/).find((part) => part.startsWith('cc_cookie='))
  if (!entry) return false
  const value = entry.slice('cc_cookie='.length)
  for (const candidate of [value, safeDecode(value)]) {
    try {
      const parsed = JSON.parse(candidate) as { categories?: unknown }
      return Array.isArray(parsed.categories) && parsed.categories.includes(category)
    } catch {
      // try the next encoding
    }
  }
  return false
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

function applyConsentChange() {
  // Google: analytics_storage follows the "Google Analytics" category.
  window.ggApplyConsent?.()

  let reload = false
  if (window.ggClarityActive && !hasConsent(CONSENT_CATEGORIES.clarity)) {
    window.ggClarityActive = false
    window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
    window.clarity?.('consent', false)
    reload = true
  }
  if (window.ggGtmActive && !hasConsent(CONSENT_CATEGORIES.tagManager)) {
    window.ggGtmActive = false
    reload = true
  }
  // A reload is the only reliable way to remove a running tracker; the gated
  // scripts do not run again without consent.
  if (reload) window.location.reload()
}

/** Watches the consent dialogs for changed consent. Returns a cleanup function. */
export function watchConsent(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined
  const onClick = (event: MouseEvent) => {
    const target = event.target as Element | null
    if (!target?.closest?.('#cc--main')) return
    // The vendor writes its cookie in its own click handler; check afterwards.
    clearTimeout(timer)
    timer = setTimeout(applyConsentChange, 300)
  }
  document.addEventListener('click', onClick)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('click', onClick)
  }
}
