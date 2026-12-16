// Helpers for the functions in api/. The leading underscore keeps Vercel from publishing this file as an endpoint.
//
// Environment variables (Vercel project settings, never in the repository):
//   SMTP_HOST      netcup mail server, e.g. mxe938.netcup.net
//   SMTP_PORT      465 (TLS, default) or 587 (STARTTLS)
//   SMTP_USER      mailbox login, e.g. the sending address
//   SMTP_PASS      mailbox password (mark as Sensitive)
//   INQUIRY_FROM   sender address; defaults to SMTP_USER

import nodemailer, { type SendMailOptions } from 'nodemailer'

const MAX_BODY_BYTES = 20_000

// Connection problems are retried once; the mail server answers in well under a second,
// so these are short network hiccups (seen in production as ETIMEDOUT). Wrong credentials
// (EAUTH) or a rejected message are not retried.
const MAX_ATTEMPTS = 2
const RETRY_DELAY_MS = 1_500
const TRANSIENT_CODES = new Set(['ETIMEDOUT', 'ECONNECTION', 'ECONNRESET', 'ESOCKET', 'EDNS', 'ECONNREFUSED'])

export function json(status: number, body: Record<string, unknown>): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } })
}

/** Only accept posts from pages of this site, so other websites cannot use the forms. */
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

/** The JSON body of a form post from this site, or the error response to send back. */
export async function readPost(request: Request): Promise<{ payload: unknown } | { response: Response }> {
  if (!isSameOrigin(request)) return { response: json(403, { error: 'forbidden' }) }
  if (!(request.headers.get('content-type') ?? '').includes('application/json')) return { response: json(415, { error: 'unsupported' }) }
  const raw = await request.text()
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) return { response: json(413, { error: 'too_large' }) }
  try {
    return { payload: JSON.parse(raw) }
  } catch {
    return { response: json(400, { error: 'invalid', fields: [] }) }
  }
}

/** Bots fill every field, including the hidden one. */
export function isBot(payload: unknown, honeypotField: string): boolean {
  const value = (payload as Record<string, unknown> | null)?.[honeypotField]
  return typeof value === 'string' && value.trim() !== ''
}

export function mailIsConfigured(): boolean {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
}

/** Sends from the studio mailbox. Logs error codes only, never addresses or form values. */
export async function sendStudioMail(label: string, message: SendMailOptions): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, INQUIRY_FROM } = process.env
  const port = Number(SMTP_PORT ?? 465)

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
      await transport.sendMail({ from: { name: 'Website · Gentle Group Studios', address: INQUIRY_FROM || SMTP_USER! }, ...message })
      if (attempt > 1) console.warn(`[${label}] sent on attempt`, attempt)
      return true
    } catch (error) {
      const { code, responseCode } = (error ?? {}) as { code?: string; responseCode?: number }
      console.error(`[${label}] sending failed`, code ?? '', responseCode ?? '', `attempt ${attempt}/${MAX_ATTEMPTS}`)
      if (attempt === MAX_ATTEMPTS || !code || !TRANSIENT_CODES.has(code)) return false
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS))
    }
  }
  return false
}
