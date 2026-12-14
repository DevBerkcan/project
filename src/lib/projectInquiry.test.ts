import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { buildInquiryMail, buildInquiryMailto, validateInquiry } from './projectInquiry'

const sendMail = vi.fn()
const createTransport = vi.fn(() => ({ sendMail }))
vi.mock('nodemailer', () => ({ default: { createTransport: (...args: unknown[]) => createTransport(...(args as [])) } }))

const { POST } = await import('../../api/project-inquiry')

const valid = {
  projectType: 'Software',
  description: 'Wir möchten unsere Auftragsabwicklung digitalisieren.\nMit Kundenportal.',
  budget: '20.000 €',
  startDate: 'Q1 2027',
  name: 'Erika Muster',
  company: 'Muster GmbH',
  email: 'erika@example.com',
}

function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request('https://www.gentlegroup.de/api/project-inquiry', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://www.gentlegroup.de', host: 'www.gentlegroup.de', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })
}

describe('validateInquiry', () => {
  it('accepts a complete inquiry and trims it', () => {
    const result = validateInquiry({ ...valid, name: '  Erika Muster ' })
    expect(result).toEqual({ ok: true, value: { ...valid } })
  })

  it('names every missing or invalid field', () => {
    const result = validateInquiry({ projectType: 'Hack', description: ' ', name: '', email: 'kein-at' })
    expect(result.ok).toBe(false)
    expect(!result.ok && result.fields.sort()).toEqual(['description', 'email', 'name', 'projectType'])
  })

  it('rejects non-string values and oversized text', () => {
    const result = validateInquiry({ ...valid, budget: 5, description: 'x'.repeat(5001) })
    expect(!result.ok && result.fields.sort()).toEqual(['budget', 'description'])
  })

  it('removes line breaks from single-line fields so they cannot add mail headers', () => {
    const result = validateInquiry({ ...valid, name: 'Erika\r\nBcc: victim@example.com' })
    expect(result.ok && result.value.name).toBe('Erika Bcc: victim@example.com')
    expect(result.ok && buildInquiryMail(result.value).subject).not.toMatch(/[\r\n]/)
  })

  it('treats anything but an object as empty input', () => {
    expect(validateInquiry(null).ok).toBe(false)
    expect(validateInquiry('text').ok).toBe(false)
  })
})

describe('buildInquiryMail', () => {
  it('lists the answers and leaves out empty optional fields', () => {
    const { subject, text } = buildInquiryMail({ ...valid, budget: '', company: '' })
    expect(subject).toBe('Projektanfrage: Software – Erika Muster')
    expect(text).toContain('Projektbeschreibung:\nWir möchten unsere Auftragsabwicklung digitalisieren.\nMit Kundenportal.')
    expect(text).toContain('E-Mail: erika@example.com')
    expect(text).not.toContain('Budgetrahmen')
    expect(text).not.toContain('Unternehmen')
  })

  it('builds an encoded mailto fallback', () => {
    const url = buildInquiryMailto(valid, 'office@gentlegroup.de')
    expect(url.startsWith('mailto:office@gentlegroup.de?subject=')).toBe(true)
    expect(decodeURIComponent(url)).toContain('Name: Erika Muster')
  })
})

describe('POST /api/project-inquiry', () => {
  const env = { ...process.env }
  beforeEach(() => {
    sendMail.mockReset().mockResolvedValue({})
    createTransport.mockClear()
    Object.assign(process.env, { SMTP_HOST: 'smtp.example.test', SMTP_PORT: '465', SMTP_USER: 'web@gentlegroup.de', SMTP_PASS: 'secret' })
    delete process.env.INQUIRY_TO
    delete process.env.INQUIRY_FROM
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })
  afterEach(() => {
    process.env = { ...env }
    vi.restoreAllMocks()
  })

  it('sends the inquiry to office@gentlegroup.de with the visitor as reply-to', async () => {
    const response = await POST(post(valid))
    expect(response.status).toBe(200)
    expect(createTransport).toHaveBeenCalledWith(expect.objectContaining({ host: 'smtp.example.test', port: 465, secure: true }))
    expect(sendMail).toHaveBeenCalledTimes(1)
    const mail = sendMail.mock.calls[0][0]
    expect(mail.to).toBe('office@gentlegroup.de')
    expect(mail.from).toEqual({ name: 'Website · Gentle Group Studios', address: 'web@gentlegroup.de' })
    expect(mail.replyTo).toEqual({ name: 'Erika Muster', address: 'erika@example.com' })
    expect(mail.subject).toBe('Projektanfrage: Software – Erika Muster')
    expect(mail.text).toContain('Unternehmen: Muster GmbH')
  })

  it('uses STARTTLS on port 587', async () => {
    process.env.SMTP_PORT = '587'
    await POST(post(valid))
    expect(createTransport).toHaveBeenCalledWith(expect.objectContaining({ port: 587, secure: false, requireTLS: true }))
  })

  it('rejects posts from other websites or without origin', async () => {
    expect((await POST(post(valid, { origin: 'https://evil.example' }))).status).toBe(403)
    const noOrigin = new Request('https://www.gentlegroup.de/api/project-inquiry', { method: 'POST', headers: { 'content-type': 'application/json', host: 'www.gentlegroup.de' }, body: JSON.stringify(valid) })
    expect((await POST(noOrigin)).status).toBe(403)
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('rejects other content types, oversized bodies and broken JSON', async () => {
    expect((await POST(post(valid, { 'content-type': 'text/plain' }))).status).toBe(415)
    expect((await POST(post({ ...valid, description: 'x'.repeat(25_000) }))).status).toBe(413)
    expect((await POST(post('{kaputt'))).status).toBe(400)
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('returns the invalid fields without sending', async () => {
    const response = await POST(post({ ...valid, email: 'kein-at' }))
    expect(response.status).toBe(400)
    expect(await response.json()).toEqual({ error: 'invalid', fields: ['email'] })
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('answers bots that fill the hidden field with success but sends nothing', async () => {
    const response = await POST(post({ ...valid, website: 'https://spam.example' }))
    expect(response.status).toBe(200)
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('reports 503 when SMTP is not configured', async () => {
    delete process.env.SMTP_PASS
    expect((await POST(post(valid))).status).toBe(503)
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('reports 502 when the mail server fails and never logs form values', async () => {
    sendMail.mockRejectedValue(Object.assign(new Error('auth'), { code: 'EAUTH', responseCode: 535 }))
    const response = await POST(post(valid))
    expect(response.status).toBe(502)
    // Wrong credentials are not retried.
    expect(sendMail).toHaveBeenCalledTimes(1)
    const logged = JSON.stringify((console.error as unknown as { mock: { calls: unknown[] } }).mock.calls)
    expect(logged).toContain('EAUTH')
    expect(logged).not.toContain('erika@example.com')
    expect(logged).not.toContain('Erika')
  })

  it('retries once after a connection timeout and then succeeds', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] })
    sendMail.mockRejectedValueOnce(Object.assign(new Error('timeout'), { code: 'ETIMEDOUT' })).mockResolvedValueOnce({})
    const pending = POST(post(valid))
    await vi.advanceTimersByTimeAsync(1_500)
    const response = await pending
    vi.useRealTimers()
    expect(response.status).toBe(200)
    expect(sendMail).toHaveBeenCalledTimes(2)
    expect(createTransport).toHaveBeenCalledTimes(2)
  })

  it('gives up after two connection timeouts', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] })
    sendMail.mockRejectedValue(Object.assign(new Error('timeout'), { code: 'ETIMEDOUT' }))
    const pending = POST(post(valid))
    await vi.advanceTimersByTimeAsync(1_500)
    const response = await pending
    vi.useRealTimers()
    expect(response.status).toBe(502)
    expect(sendMail).toHaveBeenCalledTimes(2)
  })
})
