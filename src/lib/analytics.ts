export type AnalyticsEvent =
  | 'projectCtaClicked'
  | 'contactStarted'
  /** Fired when the mail client is opened; not proof that an inquiry was sent. */
  | 'contactSubmitted'
  | 'projectViewed'
  | 'serviceViewed'
  | 'gentlesuiteProductViewed'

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
