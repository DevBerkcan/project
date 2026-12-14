// Vercel Function: POST /api/project-inquiry
// Sends the project form to the studio inbox over the netcup mailbox (SMTP).
//
// Environment variables (Vercel project settings, never in the repository):
//   SMTP_HOST      netcup mail server, e.g. mxe938.netcup.net
//   SMTP_PORT      465 (TLS, default) or 587 (STARTTLS)
//   SMTP_USER      mailbox login, e.g. the sending address
//   SMTP_PASS      mailbox password (mark as Sensitive)
//   INQUIRY_FROM   sender address; defaults to SMTP_USER
//   INQUIRY_TO     recipient; defaults to office@gentlegroup.de
//
// Logs never contain form values.

import nodemailer from 'nodemailer'
import { HONEYPOT_FIELD, buildInquiryMail, validateInquiry } from '../src/lib/projectInquiry.js'

const MAX_BODY_BYTES = 20_000
const DEFAULT_TO = 'office@gentlegroup.de'

// Connection problems are retried once; the mail server answers in well under a second,
// so these are short network hiccups (seen in production as ETIMEDOUT). Wrong credentials
// (EAUTH) or a rejected message are not retried.
const MAX_ATTEMPTS = 2
const RETRY_DELAY_MS = 1_500
const TRANSIENT_CODES = new Set(['ETIMEDOUT', 'ECONNECTION', 'ECONNRESET', 'ESOCKET', 'EDNS', 'ECONNREFUSED'])

function json(status: number, body: Record<string, unknown>): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

/** Only accept posts from pages of this site, so other websites cannot use the form. */
function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host')
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export async function POST(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) return json(403, { error: 'forbidden' })
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) return json(415, { error: 'unsupported' })

  const raw = await request.text()
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return json(413, { error: 'too_large' })

  let payload: unknown
  try {
    payload = JSON.parse(raw)
  } catch {
    return json(400, { error: 'invalid', fields: [] })
  }

  // Bots fill every field. Answer as if it worked, so they do not retry.
  const honeypot = (payload as Record<string, unknown> | null)?.[HONEYPOT_FIELD]
  if (typeof honeypot === 'string' && honeypot.trim() !== '') return json(200, { ok: true })

  const result = validateInquiry(payload)
  // `in` check instead of `!result.ok`: Vercel compiles api/ without strictNullChecks,
  // where narrowing on the boolean discriminant does not work.
  if ('fields' in result) return json(400, { error: 'invalid', fields: result.fields })

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, INQUIRY_FROM, INQUIRY_TO } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('[project-inquiry] SMTP is not configured')
    return json(503, { error: 'unavailable' })
  }

  const port = Number(SMTP_PORT ?? 465)
  const { subject, text } = buildInquiryMail(result.value)
  const message = {
    from: { name: 'Website · Gentle Group Studios', address: INQUIRY_FROM || SMTP_USER },
    to: INQUIRY_TO || DEFAULT_TO,
    replyTo: { name: result.value.name, address: result.value.email },
    subject,
    text,
  }

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    // A fresh transport per attempt, so a broken connection is not reused.
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    })
    try {
      await transport.sendMail(message)
      if (attempt > 1) console.warn('[project-inquiry] sent on attempt', attempt)
      return json(200, { ok: true })
    } catch (error) {
      const { code, responseCode } = (error ?? {}) as { code?: string; responseCode?: number }
      console.error('[project-inquiry] sending failed', code ?? '', responseCode ?? '', `attempt ${attempt}/${MAX_ATTEMPTS}`)
      if (attempt === MAX_ATTEMPTS || !code || !TRANSIENT_CODES.has(code)) return json(502, { error: 'send_failed' })
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
    }
  }
  return json(502, { error: 'send_failed' })
}
