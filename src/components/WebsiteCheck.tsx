import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { routes } from '../lib/routes'
import { siteConfig } from '../lib/siteConfig'
import { trackEvent } from '../lib/analytics'
import { EMAIL_PATTERN } from '../lib/projectInquiry'
import { HONEYPOT_FIELD, SEVERITY_LABELS, areaLabel, coverageNote, isComplete, looksLikeWebsite, overallLabel, pagesLabel, type CheckState, type CheckSummary } from '../lib/websiteCheck'

const POLL_MS = 2_500
// GentleHub gives up after six minutes; a little longer covers the last request.
const MAX_WAIT_MS = 6.5 * 60_000
const UNAVAILABLE = 'Der Website-Check ist gerade nicht erreichbar. Bitte versuchen Sie es später noch einmal.'

const inputClass = 'mt-1.5 w-full rounded-xl border border-brand-light/50 bg-transparent px-4 py-3 text-brand-light placeholder:text-brand-light/60 focus-visible:outline-2 focus-visible:outline-brand-primary focus-visible:outline-offset-2'
const labelClass = 'text-xs uppercase tracking-[0.15em] text-brand-light/70'
const buttonClass = 'inline-flex justify-center rounded-full bg-brand-primary px-7 py-4 text-sm uppercase tracking-[0.14em] text-brand-dark transition-colors hover:bg-brand-secondary disabled:opacity-60 disabled:cursor-wait'

type View =
  | { kind: 'form'; error?: string }
  | { kind: 'running'; token?: string }
  | { kind: 'done'; token: string; summary: CheckSummary }

/** Spam trap: hidden from people and assistive technology, often filled in by bots. */
function Honeypot({ id, value, onChange }: { id: string; value: string; onChange: (value: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor={id}>Fax</label>
      <input id={id} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  )
}

export default function WebsiteCheck() {
  const [view, setView] = useState<View>({ kind: 'form' })
  const [url, setUrl] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const resultRef = useRef<HTMLHeadingElement>(null)
  const token = view.kind === 'running' ? view.token : undefined

  const start = async (event: FormEvent) => {
    event.preventDefault()
    if (!looksLikeWebsite(url)) {
      setView({ kind: 'form', error: 'Bitte geben Sie eine Website-Adresse ein, zum Beispiel www.beispiel.de.' })
      return
    }
    setView({ kind: 'running' })
    trackEvent('websiteCheckStarted')
    try {
      const response = await fetch('/api/website-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: url.trim(), [HONEYPOT_FIELD]: honeypot }),
      })
      const data = (await response.json()) as { token?: string; message?: string }
      setView(response.ok && data.token ? { kind: 'running', token: data.token } : { kind: 'form', error: data.message ?? UNAVAILABLE })
    } catch {
      setView({ kind: 'form', error: UNAVAILABLE })
    }
  }

  useEffect(() => {
    if (!token) return
    const started = Date.now()
    let stopped = false
    let timer: number
    const poll = async () => {
      let state: CheckState | undefined
      try {
        const response = await fetch(`/api/website-check?token=${token}`)
        if (response.ok) state = (await response.json()) as CheckState
        else if (response.status === 404) state = { status: 'failed' }
      } catch {
        // Short connection problems: try again until the time is up.
      }
      if (stopped) return
      if (state?.status === 'done') {
        trackEvent('websiteCheckFinished')
        setView({ kind: 'done', token, summary: state })
      } else if (state?.status === 'failed' || Date.now() - started > MAX_WAIT_MS) {
        setView({ kind: 'form', error: (state?.status === 'failed' && state.error) || UNAVAILABLE })
      } else {
        timer = window.setTimeout(poll, POLL_MS)
      }
    }
    timer = window.setTimeout(poll, POLL_MS)
    return () => {
      stopped = true
      window.clearTimeout(timer)
    }
  }, [token])

  // Move keyboard and screen reader users to the result they were waiting for.
  useEffect(() => {
    if (view.kind === 'done') resultRef.current?.focus()
  }, [view.kind])

  const running = view.kind === 'running'
  const error = view.kind === 'form' ? view.error : undefined

  return (
    <section data-clarity-mask="true" className="mt-12 max-w-5xl rounded-3xl border border-brand-light/20 p-6 md:p-10" aria-label="Website prüfen">
      {view.kind !== 'done' && (
        <form onSubmit={start} noValidate>
          <Honeypot id="check-fax" value={honeypot} onChange={setHoneypot} />
          <label htmlFor="check-url" className={labelClass}>Adresse Ihrer Website</label>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <input
              id="check-url"
              type="text"
              inputMode="url"
              autoComplete="url"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={300}
              className={`${inputClass} sm:flex-1 text-lg`}
              placeholder="www.beispiel.de"
              value={url}
              readOnly={running}
              onChange={(event) => setUrl(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'check-error' : 'check-note'}
            />
            <button type="submit" disabled={running} aria-busy={running} className={`${buttonClass} shrink-0`}>{running ? 'Prüfung läuft …' : 'Website prüfen'}</button>
          </div>
          <div aria-live="polite">
            {error && <p id="check-error" className="mt-4 text-brand-secondary">{error}</p>}
            {running && (
              <div className="mt-6">
                <div className="h-1 overflow-hidden rounded-full bg-brand-light/15"><div className="h-1 w-full rounded-full bg-brand-primary motion-safe:animate-pulse" /></div>
                <p className="mt-4 text-brand-light/80">Wir lesen bis zu 75 Ihrer Seiten und messen die Ladezeit. Das dauert meist ein bis zwei Minuten. Bitte lassen Sie diese Seite geöffnet.</p>
              </div>
            )}
          </div>
          <p id="check-note" className="mt-5 text-sm leading-relaxed text-brand-light/60">
            Kostenlos und ohne Anmeldung. Die Adresse geht zur Messung an Google PageSpeed Insights. Details in der{' '}
            <Link to={routes.legal.datenschutz} className="underline underline-offset-4 hover:text-brand-light">Datenschutzerklärung</Link>.
          </p>
        </form>
      )}

      {view.kind === 'done' && (
        <>
          <Result summary={view.summary} headingRef={resultRef} />
          <ReportForm token={view.token} moreFindings={view.summary.moreFindings} hasFindings={view.summary.findings.length > 0} />
          <button type="button" onClick={() => { setUrl(''); setView({ kind: 'form' }) }} className="mt-10 text-sm uppercase tracking-[0.14em] text-brand-light/70 underline underline-offset-4 hover:text-brand-primary">Andere Website prüfen</button>
        </>
      )}
    </section>
  )
}

function Result({ summary, headingRef }: { summary: CheckSummary; headingRef: React.RefObject<HTMLHeadingElement | null> }) {
  const note = coverageNote(summary)
  const unchecked = summary.unchecked ?? []
  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="font-display font-semibold text-2xl md:text-4xl leading-tight [overflow-wrap:anywhere] focus:outline-none">Ergebnis für {summary.host}</h2>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-4">
        <span className="font-display font-semibold text-7xl md:text-8xl leading-none text-brand-primary">{summary.score}</span>
        <span className="text-lg text-brand-light/80">von 100 Punkten · {overallLabel(summary)}</span>
      </p>
      <p className="mt-3 text-sm text-brand-light/70">
        {pagesLabel(summary)}{typeof summary.coverage === 'number' && ` · Messabdeckung ${summary.coverage} %`}
      </p>
      {note && <p className={`mt-5 max-w-3xl leading-relaxed ${isComplete(summary) ? 'text-sm text-brand-light/70' : 'border-l-2 border-brand-secondary pl-4 text-brand-light/90'}`}>{note}</p>}

      <dl className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {summary.areas.map((area) => (
          <div key={area.key}>
            <div className="flex items-baseline justify-between gap-4">
              <dt>{area.title}</dt>
              <dd className="shrink-0 text-sm text-brand-light/80">{typeof area.score === 'number' && <strong className="mr-2 text-lg text-brand-light">{area.score}</strong>}{areaLabel(area)}</dd>
            </div>
            <div aria-hidden="true" className="mt-2 h-1.5 rounded-full bg-brand-light/15"><div className="h-1.5 rounded-full bg-brand-primary" style={{ width: `${area.score ?? 0}%` }} /></div>
            {typeof area.coverage === 'number' && area.coverage < 100 && <dd className="mt-1.5 text-xs text-brand-light/60">zu {area.coverage} % gemessen</dd>}
          </div>
        ))}
      </dl>

      {unchecked.length > 0 && (
        <details className="mt-10 border-t border-brand-light/15 pt-5">
          <summary className="cursor-pointer font-semibold hover:text-brand-primary">Ungeprüft: {unchecked.length === 1 ? 'ein Punkt' : `${unchecked.length} Punkte`}</summary>
          <ul className="mt-4 grid gap-4 md:grid-cols-2 md:gap-x-10">
            {unchecked.map((item) => (
              <li key={`${item.area}-${item.title}`}>
                <p className="text-brand-light/90">{item.title}</p>
                {item.reason && <p className="mt-0.5 text-sm leading-relaxed text-brand-light/60">{item.reason}</p>}
              </li>
            ))}
          </ul>
        </details>
      )}

      {summary.findings.length > 0 ? (
        <>
          <h3 className="mt-12 font-display font-semibold text-xl md:text-2xl">Das fällt zuerst auf</h3>
          <ul className="mt-4">
            {summary.findings.map((finding) => (
              <li key={finding.title} className="border-t border-brand-light/15 py-5">
                <p className="text-xs uppercase tracking-[0.15em] text-brand-secondary">{SEVERITY_LABELS[finding.severity]}{finding.count > 1 && ` · ${finding.count} Fälle`}</p>
                <p className="mt-1.5 text-lg font-semibold">{finding.title}</p>
                <p className="mt-1 max-w-3xl leading-relaxed text-brand-light/75">{finding.why}</p>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-12 text-lg">Bei den gemessenen Punkten ist uns nichts aufgefallen.</p>
      )}
    </div>
  )
}

type Contact = { name: string; email: string; company: string; phone: string; wantsCall: boolean }

const REPORT_ERRORS: Record<string, string> = {
  report_limit: 'Der Bericht wurde schon mehrfach angefordert. Bitte schreiben Sie uns, wenn er nicht angekommen ist.',
  send_failed: 'Die E-Mail konnte gerade nicht zugestellt werden. Bitte prüfen Sie die Adresse und versuchen Sie es erneut.',
}

function ReportForm({ token, moreFindings, hasFindings }: { token: string; moreFindings: number; hasFindings: boolean }) {
  const [contact, setContact] = useState<Contact>({ name: '', email: '', company: '', phone: '', wantsCall: false })
  const [errors, setErrors] = useState<{ name?: string; email?: string; form?: string }>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [honeypot, setHoneypot] = useState('')

  const update = (change: Partial<Contact>) => {
    setContact((current) => ({ ...current, ...change }))
    // The message of a field disappears as soon as it is corrected.
    setErrors((current) => ({ ...current, ...Object.fromEntries(Object.keys(change).map((key) => [key, undefined])) }))
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (status === 'sending') return
    const next: typeof errors = {}
    if (!contact.name.trim()) next.name = 'Bitte geben Sie Ihren Namen an.'
    if (!EMAIL_PATTERN.test(contact.email.trim())) next.email = 'Bitte geben Sie eine gültige E-Mail-Adresse an.'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setStatus('sending')
    try {
      const response = await fetch('/api/website-check-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // The phone number only leaves the page when the visitor wants a call.
        body: JSON.stringify({ token, ...contact, phone: contact.wantsCall ? contact.phone : '', [HONEYPOT_FIELD]: honeypot }),
      })
      if (response.ok) {
        setStatus('sent')
        trackEvent('websiteCheckReportSent', { wantsCall: String(contact.wantsCall) })
        return
      }
      const data = (await response.json()) as { error?: string; fields?: string[] }
      setErrors({
        ...(data.fields?.includes('name') ? { name: 'Bitte geben Sie Ihren Namen an.' } : {}),
        ...(data.fields?.includes('email') ? { email: 'Bitte geben Sie eine gültige E-Mail-Adresse an.' } : {}),
        ...(data.fields?.length ? {} : { form: REPORT_ERRORS[data.error ?? ''] ?? 'Der Bericht konnte gerade nicht erstellt werden. Bitte versuchen Sie es später noch einmal.' }),
      })
    } catch {
      setErrors({ form: 'Keine Verbindung. Bitte versuchen Sie es noch einmal.' })
    }
    setStatus('idle')
  }

  if (status === 'sent') {
    return (
      <div role="status" className="mt-10 rounded-2xl border border-brand-primary/50 p-6 md:p-8">
        <p className="font-display font-semibold text-2xl text-brand-primary">Der Bericht ist unterwegs.</p>
        <p className="mt-3 leading-relaxed text-brand-light/80">
          Bitte schauen Sie in Ihr Postfach, gegebenenfalls auch im Spam-Ordner.{' '}
          {contact.wantsCall ? 'Wir melden uns bei Ihnen, um das Ergebnis zu besprechen.' : <>Möchten Sie das Ergebnis besprechen? <Link to={routes.contactBooking} className="underline underline-offset-4 hover:text-brand-primary">Kostenloses Erstgespräch buchen</Link>.</>}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="mt-12 border-t border-brand-light/20 pt-10">
      <h3 className="font-display font-semibold text-2xl">Ausführlichen Bericht als PDF anfordern</h3>
      <p className="mt-3 max-w-2xl leading-relaxed text-brand-light/75">
        {moreFindings > 0 && `Der Bericht enthält ${moreFindings === 1 ? 'einen weiteren Punkt' : `${moreFindings} weitere Punkte`}. `}
        {hasFindings ? 'Sie sehen darin zu jedem Punkt die betroffenen Seiten, die Lösung und den ungefähren Aufwand.' : 'Der Bericht fasst alle Ergebnisse zum Weitergeben zusammen.'}
      </p>
      <Honeypot id="report-fax" value={honeypot} onChange={setHoneypot} />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="report-name" className={labelClass}>Name *</label>
          <input id="report-name" type="text" autoComplete="name" required maxLength={120} className={inputClass} value={contact.name} onChange={(event) => update({ name: event.target.value })} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'report-name-error' : undefined} />
          {errors.name && <p id="report-name-error" className="mt-1.5 text-sm text-brand-secondary">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="report-email" className={labelClass}>E-Mail *</label>
          <input id="report-email" type="email" autoComplete="email" required maxLength={254} className={inputClass} value={contact.email} onChange={(event) => update({ email: event.target.value })} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'report-email-error' : undefined} />
          {errors.email && <p id="report-email-error" className="mt-1.5 text-sm text-brand-secondary">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="report-company" className={labelClass}>Unternehmen (optional)</label>
          <input id="report-company" type="text" autoComplete="organization" maxLength={160} className={inputClass} value={contact.company} onChange={(event) => update({ company: event.target.value })} />
        </div>
        {contact.wantsCall && (
          <div>
            <label htmlFor="report-phone" className={labelClass}>Telefon (optional)</label>
            <input id="report-phone" type="tel" autoComplete="tel" maxLength={60} className={inputClass} value={contact.phone} onChange={(event) => update({ phone: event.target.value })} />
          </div>
        )}
      </div>
      <label className="mt-5 flex items-start gap-3 leading-relaxed">
        <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-brand-primary" checked={contact.wantsCall} onChange={(event) => update({ wantsCall: event.target.checked })} />
        <span>Bitte melden Sie sich bei mir, um das Ergebnis kostenlos zu besprechen.</span>
      </label>
      <button type="submit" disabled={status === 'sending'} aria-busy={status === 'sending'} className={`${buttonClass} mt-6`}>{status === 'sending' ? 'Wird erstellt …' : 'Bericht per E-Mail erhalten'}</button>
      <div aria-live="polite">
        {errors.form && <p className="mt-4 text-brand-secondary">{errors.form} <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">{siteConfig.email}</a></p>}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-brand-light/60">
        Wir nutzen Ihre Angaben für den Bericht und, falls gewünscht, für das Gespräch. Keine Werbung. Details in der{' '}
        <Link to={routes.legal.datenschutz} className="underline underline-offset-4 hover:text-brand-light">Datenschutzerklärung</Link>.
      </p>
    </form>
  )
}
