import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { PDFDocument } from 'pdf-lib'
import { looksLikeWebsite, ratingLabel, type WebsiteCheckReport } from './websiteCheck'

const sendMail = vi.fn()
vi.mock('nodemailer', () => ({ default: { createTransport: () => ({ sendMail }) } }))

const check = await import('../../api/website-check')
const reportApi = await import('../../api/website-check-report')
const { buildReportPdf } = await import('../../api/_websiteCheckPdf')

const TOKEN = 'a'.repeat(32)
const KEY = 'test-key-0123456789abcdef0123456789abcdef'

const report: WebsiteCheckReport = {
  host: 'www.muster.de',
  result: {
    url: 'https://www.muster.de/',
    checkedAt: '2026-12-16T10:00:00Z',
    pages: 4,
    score: 61,
    areas: [
      { key: 'seo', title: 'Auffindbarkeit bei Google', score: 52, findings: 2 },
      { key: 'geo', title: 'Sichtbarkeit in KI-Antworten', score: 60, findings: 1 },
      { key: 'speed', title: 'Mobile Ladezeit', score: null, findings: 0 },
      { key: 'accessibility', title: 'Barrierefreiheit (automatischer Test)', score: 83, findings: 1 },
    ],
    findings: [
      { area: 'seo', severity: 'critical', title: 'Defekter interner Link', why: 'Führt ins Leere.', count: 1, examples: [{ url: `https://www.muster.de/${'lang'.repeat(60)}`, detail: 'Titel „日本語 🚀“ → kaputt' }] },
    ],
    performance: { score: 40, lcpMs: 5200, cls: 0.2, tbtMs: 310, opportunities: ['Bilder verkleinern'] },
    accessibilityIssues: ['`[alt]` fehlt'],
  },
}

function post(path: string, body: unknown, headers: Record<string, string> = {}) {
  return new Request(`https://www.gentlegroup.de${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://www.gentlegroup.de', host: 'www.gentlegroup.de', 'x-real-ip': '203.0.113.9', ...headers },
    body: JSON.stringify(body),
  })
}

describe('website check helpers', () => {
  it('recognises website addresses', () => {
    for (const ok of ['muster.de', 'https://www.muster.de/pfad', ' müller.de ']) expect(looksLikeWebsite(ok), ok).toBe(true)
    for (const bad of ['', 'muster', 'zwei worte.de', 'ftp://muster.de', 'mailto:a@b.de']) expect(looksLikeWebsite(bad), bad).toBe(false)
  })

  it('names the rating, also without a value', () => {
    expect([95, 89, 49, null, undefined].map(ratingLabel)).toEqual(['Gut', 'Ausbaufähig', 'Handlungsbedarf', 'Nicht messbar', 'Nicht messbar'])
  })
})

describe('website check PDF', () => {
  it('copes with characters the font does not know and with very long addresses', async () => {
    const pdf = await PDFDocument.load(await buildReportPdf(report))
    expect(pdf.getPageCount()).toBeGreaterThanOrEqual(1)
    expect(pdf.getTitle()).toBe('Website-Check www.muster.de')
  })
})

describe('website check functions', () => {
  const env = { ...process.env }
  const hub = vi.fn()
  beforeEach(() => {
    Object.assign(process.env, { WEBSITE_CHECK_KEY: KEY, GENTLEHUB_API_URL: 'https://hub.example.test/', SMTP_HOST: 'smtp.example.test', SMTP_USER: 'web@gentlegroup.de', SMTP_PASS: 'secret' })
    hub.mockReset()
    sendMail.mockReset().mockResolvedValue({})
    vi.stubGlobal('fetch', hub)
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    process.env = { ...env }
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('starts a check with key and visitor address, and returns only the token', async () => {
    hub.mockResolvedValue(Response.json({ token: TOKEN }, { status: 202 }))
    const response = await check.POST(post('/api/website-check', { url: 'muster.de' }))
    expect(response.status).toBe(202)
    expect(await response.json()).toEqual({ token: TOKEN })
    const [url, init] = hub.mock.calls[0]
    expect(url).toBe('https://hub.example.test/api/public/website-check')
    expect(init.headers).toMatchObject({ 'X-Website-Check-Key': KEY, 'X-Visitor-Ip': '203.0.113.9' })
  })

  it('refuses other origins, bots and empty input without calling GentleHub', async () => {
    expect((await check.POST(post('/api/website-check', { url: 'muster.de' }, { origin: 'https://evil.example' }))).status).toBe(403)
    expect((await check.POST(post('/api/website-check', { url: 'muster.de', fax: '123' }))).status).toBe(400)
    expect((await check.POST(post('/api/website-check', { url: ' ' }))).status).toBe(400)
    expect((await check.GET(new Request('https://www.gentlegroup.de/api/website-check?token=../../ai'))).status).toBe(404)
    expect(hub).not.toHaveBeenCalled()
  })

  it('passes limit messages on and hides a wrong key as "unavailable"', async () => {
    hub.mockResolvedValueOnce(Response.json({ message: 'Tageslimit', code: 'visitor_limit' }, { status: 429 }))
    const limited = await check.POST(post('/api/website-check', { url: 'muster.de' }))
    expect(limited.status).toBe(429)
    expect(await limited.json()).toEqual({ error: 'visitor_limit', message: 'Tageslimit' })
    hub.mockResolvedValueOnce(Response.json({ message: 'Kein Zugriff.' }, { status: 403 }))
    expect((await check.POST(post('/api/website-check', { url: 'muster.de' }))).status).toBe(503)
  })

  it('mails the PDF to the visitor without repeating their input', async () => {
    hub.mockResolvedValue(Response.json(report))
    const response = await reportApi.POST(post('/api/website-check-report', { token: TOKEN, name: 'Gewinn! http://spam.example', email: 'erika@muster.de', wantsCall: true }))
    expect(response.status).toBe(200)
    const mail = sendMail.mock.calls[0][0]
    expect(mail.to).toBe('erika@muster.de')
    expect(mail.replyTo).toBe('office@gentlegroup.de')
    expect(mail.subject).toBe('Ihr Website-Check für www.muster.de')
    expect(mail.text).not.toContain('spam.example')
    expect(mail.attachments[0].filename).toBe('Website-Check-www.muster.de.pdf')
    expect(mail.attachments[0].content.subarray(0, 5).toString()).toBe('%PDF-')
  })

  it('names invalid fields and sends nothing', async () => {
    hub.mockResolvedValue(Response.json({ code: 'validation_error', errors: { email: 'ungültig' } }, { status: 400 }))
    const response = await reportApi.POST(post('/api/website-check-report', { token: TOKEN, name: 'Erika', email: 'x' }))
    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'validation_error', fields: ['email'] })
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('does not store a lead when the report could not be mailed anyway, and reports failed mails', async () => {
    delete process.env.SMTP_PASS
    expect((await reportApi.POST(post('/api/website-check-report', { token: TOKEN, name: 'Erika', email: 'erika@muster.de' }))).status).toBe(503)
    expect(hub).not.toHaveBeenCalled()
    process.env.SMTP_PASS = 'secret'
    hub.mockResolvedValue(Response.json(report))
    sendMail.mockRejectedValue(Object.assign(new Error('no'), { code: 'EENVELOPE', responseCode: 550 }))
    expect((await reportApi.POST(post('/api/website-check-report', { token: TOKEN, name: 'Erika', email: 'erika@muster.de' }))).status).toBe(502)
  })
})
