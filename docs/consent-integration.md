# Legal Cockpit consent integration

The supplied Legal Cockpit v2 script is included once in `index.html`, which is
also the template for all prerendered pages. Its settings link lives outside the
React root because the vendor binds existing links once during initialization.
It survives client-side navigation and falls back to `/datenschutz` if the vendor
script cannot load. German and dark mode are intentional; console logging is off.

## Current status

- Configured categories: `Google Tag Manager`, `Microsoft`, `Google Analytics`.
- **Microsoft Clarity is installed** (project `zpa0ndk1m6`, since 2026-12-07):
  - `index.html` holds the tag as `type="text/plain"` with
    `data-cookiecategory="Microsoft"`. Legal Cockpit activates it only after
    consent, and on later page loads while consent is stored. The tag also sends
    Clarity's Consent API signal (`consentv2`, analytics granted, ads denied).
  - `src/lib/consent.ts` detects a revoked consent after the consent
    dialogs are used, sends `consentv2` denied and `consent false`, and reloads
    the page so the running tracker is gone.
  - `/projekt-starten` is masked with `data-clarity-mask="true"`.
  - Verified in Chrome against the live vendor script: no Clarity request or
    cookie before consent or after rejection; `_clck`/`_clsk` only after
    acceptance; revocation reloads the page and Clarity is not loaded again.
- **Google Tag Manager is installed** (container `GTM-N7R22NPX`, since 2026-12-07):
  - A plain inline script in `<head>` sets Google Consent Mode v2 defaults
    (`ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` all
    `denied`). It only writes to the local `dataLayer`; nothing is loaded.
  - `analytics_storage` follows the Legal Cockpit category `Google Analytics`
    (`window.ggApplyConsent`). Ad signals stay `denied`, because the banner has no
    Google Ads category yet (see `docs/marketing/google-ads/README.md`, section 5).
  - The container itself is `type="text/plain"` with
    `data-cookiecategory="Google Tag Manager"` and updates Consent Mode before
    `gtm.js` starts. The `<noscript>` iframe is deliberately omitted.
  - `src/lib/consent.ts` updates Consent Mode after the consent dialogs are used and
    reloads the page when GTM or Clarity lost consent.
  - `trackEvent` pushes the existing events to the `dataLayer` only after GTM is
    active. `contactSubmitted` fires when the mail client opens; it is not proof
    of a sent inquiry and must not be used as a Google Ads conversion.
  - Every tag inside the container must require its own consent: set GA4 tags to
    require `analytics_storage` (additional consent checks) so they do not fire
    when only `Google Tag Manager` was accepted.
- The banner's generic tracking description must be reviewed before publication.
- No third-party tracking script or external iframe was found in the current
  application. Do not mask the React entrypoint, SEO JSON-LD, or consent script.
- The existing external Fontshare stylesheet is not blocked by script masking.
- Legal pages still need the user's generated texts before launch.
- `data-cc-non-eu-consent="false"` is preserved from the supplied configuration;
  it is not a technical restriction on international data transfers.
- The inspected vendor script makes requests to Legal Cockpit's consent endpoint
  on first selection and changes, even with console logs disabled.

## Adding tracking

Use `type="text/plain"` AND the exact configured category, for example
`data-cookiecategory="Google Analytics"`. A generic `analytics` category does not
match this configuration. Microsoft includes Clarity in the vendor cookie list,
but the inspected script does not call Clarity's Consent API.

Do not load a whole GTM container on the assumption that this grants permission
for all its tags. Each tag must respect its own service consent. Before enabling
tracking, implement and test updates and revocation, including Clarity's current
Consent API. Removing cookies alone does not stop an already loaded tracker.

Exclude the project inquiry flow from recordings, including when reached through
client-side navigation. Never send form values or personal data to analytics.
Opening a mail client is not proof that an inquiry was sent.

For future supported embeds, use vendor placeholders instead of live iframes,
e.g. `<div data-service="Youtube" data-id="VIDEO_ID" data-autoscale></div>`.

## Content Security Policy

`vercel.json` sends a `Content-Security-Policy-Report-Only` header (since 2026-12-14).
It blocks nothing; browsers only log violations in the developer console. There is no
report endpoint, so violations are not collected anywhere.

When you add a script, pixel, embed or tracking endpoint, add its host to the matching
directive (`script-src`, `img-src`, `connect-src`, `frame-src`). A test in
`src/data/seoContract.test.ts` fails when `index.html` loads a script host that
`script-src` does not allow. Tags added inside the GTM container are not covered by
that test: check the browser console for `[Report Only]` messages after publishing
the container.

Switch to the enforcing `Content-Security-Policy` header only after the report-only
policy has run without violations, including with consent given. `'unsafe-inline'`
in `script-src` is needed for the inline Consent Mode and GTM snippets and for scripts
that GTM injects.

## Browser verification before release

- Fresh visit, reject optional, selective accept, accept all, reload, and revoke.
- Inspect network, cookies and storage in every state; no optional tracking before consent.
- Reopen settings after a React route change and on a directly loaded subpage.
- Verify blocked-script fallback, mobile layout, keyboard focus, dialog scrolling,
  reduced motion, and contrast in both consent dialogs.
- Recheck when the externally hosted vendor script changes.
