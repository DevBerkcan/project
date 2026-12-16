// Vercel Function: POST /api/project-inquiry
// Sends the project form to the studio inbox over the netcup mailbox (SMTP).
//
// Environment variables: SMTP_* and INQUIRY_FROM (see _shared.ts) and
//   INQUIRY_TO     recipient; defaults to office@gentlegroup.de
//
// Logs never contain form values.

import { HONEYPOT_FIELD, buildInquiryMail, validateInquiry } from '../src/lib/projectInquiry.js'
import { isBot, json, mailIsConfigured, readPost, sendStudioMail } from './_shared.js'

const DEFAULT_TO = 'office@gentlegroup.de'

export async function POST(request: Request): Promise<Response> {
  const post = await readPost(request)
  if ('response' in post) return post.response

  // Answer bots as if it worked, so they do not retry.
  if (isBot(post.payload, HONEYPOT_FIELD)) return json(200, { ok: true })

  const result = validateInquiry(post.payload)
  // `in` check instead of `!result.ok`: Vercel compiles api/ without strictNullChecks,
  // where narrowing on the boolean discriminant does not work.
  if ('fields' in result) return json(400, { error: 'invalid', fields: result.fields })

  if (!mailIsConfigured()) {
    console.error('[project-inquiry] SMTP is not configured')
    return json(503, { error: 'unavailable' })
  }

  const { subject, text } = buildInquiryMail(result.value)
  const sent = await sendStudioMail('project-inquiry', {
    to: process.env.INQUIRY_TO || DEFAULT_TO,
    replyTo: { name: result.value.name, address: result.value.email },
    subject,
    text,
  })
  return sent ? json(200, { ok: true }) : json(502, { error: 'send_failed' })
}
