// Vercel Function: POST /api/website-check-report
// Stores the contact as a lead in GentleHub, builds the PDF from the full result and mails it to the visitor.
// The mail contains no visitor input, so the form cannot be used to send texts to other people.

import { HONEYPOT_FIELD, type WebsiteCheckReport } from '../src/lib/websiteCheck.js'
import { isBot, json, mailIsConfigured, readPost, sendStudioMail } from './_shared.js'
import { TOKEN_PATTERN, callHub } from './_hub.js'
import { buildReportMail, buildReportPdf } from './_websiteCheckPdf.js'

const DEFAULT_REPLY_TO = 'office@gentlegroup.de'

export async function POST(request: Request): Promise<Response> {
  const post = await readPost(request)
  if ('response' in post) return post.response
  if (isBot(post.payload, HONEYPOT_FIELD)) return json(200, { ok: true })

  const input = (typeof post.payload === 'object' && post.payload !== null ? post.payload : {}) as Record<string, unknown>
  const text = (key: string) => (typeof input[key] === 'string' ? (input[key] as string) : '')
  if (!TOKEN_PATTERN.test(text('token'))) return json(404, { error: 'not_found' })
  // Before the lead is stored: without a mailbox the promised report could not be sent.
  if (!mailIsConfigured()) {
    console.error('[website-check] SMTP is not configured')
    return json(503, { error: 'unavailable' })
  }

  const { status, data } = await callHub(request, `/${text('token')}/report`, {
    name: text('name'),
    email: text('email'),
    company: text('company'),
    phone: text('phone'),
    wantsCall: input.wantsCall === true,
  })
  if (status !== 200) {
    const fields = data.errors && typeof data.errors === 'object' ? Object.keys(data.errors) : []
    return json(status >= 400 ? status : 502, { error: data.code ?? 'unavailable', fields })
  }

  const report = data as unknown as WebsiteCheckReport
  let pdf: Uint8Array
  try {
    pdf = await buildReportPdf(report)
  } catch (error) {
    console.error('[website-check] PDF failed', (error as Error)?.message ?? '')
    return json(500, { error: 'pdf_failed' })
  }

  const sent = await sendStudioMail('website-check', {
    to: text('email').trim(),
    replyTo: process.env.INQUIRY_TO || DEFAULT_REPLY_TO,
    ...buildReportMail(report),
    attachments: [{ filename: `Website-Check-${report.host}.pdf`, content: Buffer.from(pdf), contentType: 'application/pdf' }],
  })
  return sent ? json(200, { ok: true }) : json(502, { error: 'send_failed' })
}
