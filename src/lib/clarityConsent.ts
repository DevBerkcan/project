// Microsoft Clarity is loaded only by the consent-gated script in index.html
// (`type="text/plain"`, `data-cookiecategory="Microsoft"`), which Legal Cockpit
// activates after consent. Legal Cockpit has no revoke hook for this category and
// only deletes cookies, which does not stop a running tracker. This module notices
// a revoked consent and stops Clarity.

export const CLARITY_CONSENT_CATEGORY = 'Microsoft'

type ClarityFn = (...args: unknown[]) => void

declare global {
  interface Window {
    clarity?: ClarityFn
    /** Set by the consent-gated Clarity script once it has run. */
    ggClarityActive?: boolean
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

function stopClarityIfRevoked() {
  if (!window.ggClarityActive || hasConsent(CLARITY_CONSENT_CATEGORY)) return
  window.ggClarityActive = false
  window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' })
  window.clarity?.('consent', false)
  // A reload is the only reliable way to remove an already running tracker;
  // the gated script does not run again without consent.
  window.location.reload()
}

/** Watches the consent dialogs for a revoked Clarity consent. Returns a cleanup function. */
export function watchClarityConsent(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined
  const onClick = (event: MouseEvent) => {
    const target = event.target as Element | null
    if (!target?.closest?.('#cc--main')) return
    // The vendor writes its cookie in its own click handler; check afterwards.
    clearTimeout(timer)
    timer = setTimeout(stopClarityIfRevoked, 300)
  }
  document.addEventListener('click', onClick)
  return () => {
    clearTimeout(timer)
    document.removeEventListener('click', onClick)
  }
}
