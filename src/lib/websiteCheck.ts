// Shared by the website check page (browser) and the functions in api/. No DOM or Node APIs here.

export type CheckSeverity = 'critical' | 'warning' | 'info'

export type CheckArea = {
  key: 'seo' | 'geo' | 'speed' | 'accessibility'
  title: string
  /** Missing when the area could not be measured. */
  score?: number | null
  findings: number
}

export type CheckFinding = { area: CheckArea['key']; severity: CheckSeverity; title: string; why: string; count: number }

/** What visitors see without leaving contact data. */
export type CheckSummary = {
  host: string
  checkedAt: string
  pages: number
  score: number
  areas: CheckArea[]
  findings: CheckFinding[]
  moreFindings: number
}

export type CheckState =
  | { status: 'queued' | 'running' }
  | { status: 'failed'; error?: string }
  | ({ status: 'done' } & CheckSummary)

/** Full result; only used on the server for the PDF. */
export type WebsiteCheckReport = {
  host: string
  result: {
    url: string
    checkedAt: string
    pages: number
    score: number
    areas: CheckArea[]
    findings: (CheckFinding & { examples: { url?: string | null; detail?: string | null }[] })[]
    performance?: { score?: number | null; lcpMs?: number | null; cls?: number | null; tbtMs?: number | null; opportunities: string[] } | null
    accessibilityIssues: string[]
  }
}

/** Name of the hidden field that people never fill in; bots often do. */
export const HONEYPOT_FIELD = 'fax'

export const SEVERITY_LABELS: Record<CheckSeverity, string> = { critical: 'Wichtig', warning: 'Verbessern', info: 'Hinweis' }

export function ratingLabel(score: number | null | undefined): string {
  if (score === null || score === undefined) return 'Nicht messbar'
  if (score >= 90) return 'Gut'
  if (score >= 50) return 'Ausbaufähig'
  return 'Handlungsbedarf'
}

/** The total only covers measured areas; say so when one is missing. */
export function missingAreasNote(areas: CheckArea[]): string | null {
  const missing = areas.filter((area) => typeof area.score !== 'number').map((area) => area.title)
  return missing.length > 0 ? `Nicht messbar und nicht in der Gesamtzahl enthalten: ${missing.join(', ')}.` : null
}

/** Quick check before sending; GentleHub has the final say. */
export function looksLikeWebsite(input: string): boolean {
  const text = input.trim()
  try {
    const url = new URL(text.includes('://') ? text : `https://${text}`)
    return /^https?:$/.test(url.protocol) && !url.username && /^[^.\s]+(\.[^.\s]+)+$/.test(url.hostname) && !/\s/.test(text)
  } catch {
    return false
  }
}
