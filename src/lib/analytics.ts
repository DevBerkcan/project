export type AnalyticsEvent =
  | 'projectCtaClicked'
  | 'contactStarted'
  /** Fired when the mail client is opened; not proof that an inquiry was sent. */
  | 'contactSubmitted'
  | 'projectViewed'
  | 'serviceViewed'
  | 'gentlesuiteProductViewed'
  /** Click on a tel: link; payload is the page path only, never the number. */
  | 'phoneClicked'
  /** Click on a mailto: link; payload is the page path only, never the address. */
  | 'emailClicked'
  /** Validation errors in the project form; payload names the fields, never their values. */
  | 'formError'

/**
 * Sends interaction events to the Google Tag Manager dataLayer, but only after the
 * consent-gated GTM script has run. Before consent nothing is queued, so no event
 * from before the consent reaches GTM later. Payloads must never contain form values
 * or personal data.
 */
export function trackEvent(event: AnalyticsEvent, payload?: Record<string, string>) {
  if (import.meta.env.DEV) {
    console.debug('[analytics]', event, payload ?? {})
  }
  if (typeof window === 'undefined' || !window.ggGtmActive) return
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push({ event, ...payload })
}

/**
 * Tracks clicks on phone and e-mail links anywhere on the page, including links in
 * legal texts. Only the page path is sent. Returns a cleanup function.
 */
export function watchContactClicks(): () => void {
  const onClick = (event: MouseEvent) => {
    const link = (event.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]')
    if (!link) return
    const isPhone = link.getAttribute('href')!.startsWith('tel:')
    trackEvent(isPhone ? 'phoneClicked' : 'emailClicked', { location: window.location.pathname })
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}
