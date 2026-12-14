import { CONSENT_CATEGORIES, hasConsent } from './consent'

// The four page/product events already have dedicated GTM tags. Only send
// contact signals here. The project form opens a mail client, so it cannot
// confirm delivery and must never count as a completed lead.
const contactSignals: Partial<Record<AnalyticsEvent, string>> = {
  contactStarted: 'project_form_start',
  contactSubmitted: 'project_mailto_open',
  phoneClicked: 'phone_click',
  emailClicked: 'email_click',
  formError: 'project_form_error',
  bookingClicked: 'booking_click',
}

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
  /** Click on a Google Calendar booking link; payload is the page path and the first name only. */
  | 'bookingClicked'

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

  const signal = contactSignals[event]
  if (!signal || !hasConsent(CONSENT_CATEGORIES.tagManager) || !hasConsent(CONSENT_CATEGORIES.analytics)) return
  // Use the existing Google tag. Never forward field values or link targets.
  const google = window as Window & { gtag?: (command: 'event', name: string, options: { send_to: string }) => void }
  google.gtag?.('event', signal, { send_to: 'G-GHW7M6WP8M' })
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
