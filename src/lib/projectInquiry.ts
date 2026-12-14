// Shared by the project form (browser) and api/project-inquiry.ts (server), so both apply
// the same rules. No DOM or Node APIs here.

export const PROJECT_TYPES = ['Software', 'Website', 'KI / Automatisierung', 'Mobile App', 'Sonstiges'] as const

export type ProjectInquiry = {
  projectType: string
  description: string
  budget: string
  startDate: string
  name: string
  company: string
  email: string
}

export const EMPTY_INQUIRY: ProjectInquiry = {
  projectType: PROJECT_TYPES[0],
  description: '',
  budget: '',
  startDate: '',
  name: '',
  company: '',
  email: '',
}

/** Name of the hidden field that people never fill in; bots often do. */
export const HONEYPOT_FIELD = 'website'

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const MAX_LENGTH: Record<keyof ProjectInquiry, number> = {
  projectType: 40,
  description: 5000,
  budget: 120,
  startDate: 120,
  name: 120,
  company: 160,
  email: 254,
}

export type ValidationResult =
  | { ok: true; value: ProjectInquiry }
  | { ok: false; fields: (keyof ProjectInquiry)[] }

/** Checks untrusted input. Single-line fields lose line breaks, so they cannot add mail headers. */
export function validateInquiry(input: unknown): ValidationResult {
  const source = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>
  const value = { ...EMPTY_INQUIRY }
  const fields: (keyof ProjectInquiry)[] = []

  for (const key of Object.keys(EMPTY_INQUIRY) as (keyof ProjectInquiry)[]) {
    const raw = source[key]
    if (raw !== undefined && typeof raw !== 'string') {
      fields.push(key)
      continue
    }
    // Explicit check instead of narrowing: Vercel compiles api/ without strictNullChecks.
    let text = typeof raw === 'string' ? raw.trim() : ''
    if (key !== 'description') text = text.replace(/[\r\n]+/g, ' ')
    if (text.length > MAX_LENGTH[key]) fields.push(key)
    value[key] = text
  }

  if (!(PROJECT_TYPES as readonly string[]).includes(value.projectType)) fields.push('projectType')
  if (!value.description) fields.push('description')
  if (!value.name) fields.push('name')
  if (!EMAIL_PATTERN.test(value.email)) fields.push('email')

  const unique = [...new Set(fields)]
  return unique.length > 0 ? { ok: false, fields: unique } : { ok: true, value }
}

/** Plain-text mail for the studio inbox. */
export function buildInquiryMail(inquiry: ProjectInquiry): { subject: string; text: string } {
  const subject = `Projektanfrage: ${inquiry.projectType} – ${inquiry.name}`
  const lines = [
    `Projektart: ${inquiry.projectType}`,
    '',
    'Projektbeschreibung:',
    inquiry.description,
    '',
    inquiry.budget ? `Budgetrahmen: ${inquiry.budget}` : null,
    inquiry.startDate ? `Gewünschter Start: ${inquiry.startDate}` : null,
    '',
    `Name: ${inquiry.name}`,
    inquiry.company ? `Unternehmen: ${inquiry.company}` : null,
    `E-Mail: ${inquiry.email}`,
  ].filter((line): line is string => line !== null)
  return { subject, text: lines.join('\n') }
}

/** Fallback when the server cannot send: opens the visitor's mail program. */
export function buildInquiryMailto(inquiry: ProjectInquiry, to: string): string {
  const { subject, text } = buildInquiryMail(inquiry)
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
}
