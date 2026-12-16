// Server-side access to the website check in GentleHub.
//
// Environment variables (Vercel project settings, never in the repository):
//   WEBSITE_CHECK_KEY   shared key, the same value as WebsiteCheck:ApiKey in GentleHub (mark as Sensitive)
//   GENTLEHUB_API_URL   optional, defaults to the production API

const DEFAULT_API = 'https://gentlehub.runasp.net'
const TIMEOUT_MS = 20_000

/** Calls GentleHub and returns status and body; 503 when the check is not set up or GentleHub cannot be reached. */
export async function callHub(request: Request, path: string, body?: unknown): Promise<{ status: number; data: Record<string, unknown> }> {
  const key = process.env.WEBSITE_CHECK_KEY
  if (!key) {
    console.error('[website-check] WEBSITE_CHECK_KEY is not configured')
    return { status: 503, data: {} }
  }
  // Set by Vercel's proxy, visitors cannot forge it. GentleHub only stores a daily changing hash for the limit.
  const visitor = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown'
  try {
    const response = await fetch(`${(process.env.GENTLEHUB_API_URL ?? DEFAULT_API).replace(/\/+$/, '')}/api/public/website-check${path}`, {
      method: body === undefined ? 'GET' : 'POST',
      headers: {
        'X-Website-Check-Key': key,
        'X-Visitor-Ip': visitor,
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const data = (await response.json()) as Record<string, unknown>
    // A wrong key is our configuration problem, not the visitor's.
    if (response.status === 401 || response.status === 403) {
      console.error('[website-check] GentleHub rejected the key')
      return { status: 503, data: {} }
    }
    return { status: response.status, data }
  } catch (error) {
    console.error('[website-check] GentleHub is not reachable', (error as Error)?.name ?? '')
    return { status: 503, data: {} }
  }
}

export const TOKEN_PATTERN = /^[A-Za-z0-9_-]{32}$/
