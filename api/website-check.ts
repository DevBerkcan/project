// Vercel Function: /api/website-check
// POST { url }        starts a check in GentleHub and returns its token
// GET  ?token=...     state of the check; when done, the summary (never the full report)

import { HONEYPOT_FIELD } from '../src/lib/websiteCheck.js'
import { isBot, json, readPost } from './_shared.js'
import { TOKEN_PATTERN, callHub } from './_hub.js'

export async function POST(request: Request): Promise<Response> {
  const post = await readPost(request)
  if ('response' in post) return post.response
  if (isBot(post.payload, HONEYPOT_FIELD)) return json(400, { error: 'invalid' })

  const url = (post.payload as Record<string, unknown> | null)?.url
  if (typeof url !== 'string' || !url.trim() || url.length > 300) return json(400, { error: 'invalid' })

  const { status, data } = await callHub(request, '', { url })
  if (status === 202 && typeof data.token === 'string') return json(202, { token: data.token })
  return json(status >= 400 ? status : 502, { error: data.code ?? 'unavailable', message: data.message })
}

export async function GET(request: Request): Promise<Response> {
  const token = new URL(request.url, 'https://localhost').searchParams.get('token') ?? ''
  if (!TOKEN_PATTERN.test(token)) return json(404, { error: 'not_found' })
  const { status, data } = await callHub(request, `/${token}`)
  return status === 200 ? json(200, data) : json(status, { error: data.code ?? 'unavailable' })
}
