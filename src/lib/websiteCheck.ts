// Shared by the website check page (browser) and the functions in api/. No DOM or Node APIs here.

export type CheckSeverity = 'critical' | 'warning' | 'info'

export type CheckArea = {
  key: 'seo' | 'content' | 'geo' | 'aeo' | 'speed' | 'accessibility' | 'local'
  title: string
  /** Missing when the area could not be measured. */
  score?: number | null
  findings: number
  /** Share of the total in percent; missing in results from before the new scoring. */
  weight?: number | null
  /** Measured share of this area in percent. */
  coverage?: number | null
}

/** A passed check, or one that could not be measured (then with the reason). */
export type CheckNote = { area: CheckArea['key']; title: string; reason?: string | null }

type Coverage = {
  areas: CheckArea[]
  /** Measured share of the whole assessment in percent. */
  coverage?: number | null
  /** Pages the site has according to its sitemap. */
  knownPages?: number | null
  unchecked?: CheckNote[]
}

export type CheckFinding = { area: CheckArea['key']; severity: CheckSeverity; title: string; why: string; count: number }

/** What visitors see without leaving contact data. */
export type CheckSummary = Coverage & {
  host: string
  checkedAt: string
  pages: number
  score: number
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
  result: Coverage & {
    url: string
    checkedAt: string
    pages: number
    score: number
    passed?: CheckNote[]
    findings: (CheckFinding & { solution?: string | null; effort?: string | null; examples: { url?: string | null; detail?: string | null }[] })[]
    performance?: { score?: number | null; lcpMs?: number | null; cls?: number | null; tbtMs?: number | null; opportunities: string[] } | null
    accessibilityIssues: string[]
  }
}

/** Name of the hidden field that people never fill in; bots often do. */
export const HONEYPOT_FIELD = 'fax'

export const SEVERITY_LABELS: Record<CheckSeverity, string> = { critical: 'Zuerst angehen', warning: 'Danach angehen', info: 'Bei Gelegenheit' }

export function ratingLabel(score: number | null | undefined): string {
  if (score === null || score === undefined) return 'Nicht messbar'
  if (score >= 90) return 'Hervorragend'
  if (score >= 75) return 'Gut'
  if (score >= 60) return 'Optimierungsbedarf'
  if (score >= 40) return 'Deutlicher Handlungsbedarf'
  return 'Kritisch'
}

/** A good number for half of an area must not read like a verdict on all of it, e.g. AI basics without real mentions. */
export function areaLabel({ score, coverage }: CheckArea): string {
  return typeof score === 'number' && typeof coverage === 'number' && coverage < 80 ? 'Teilergebnis' : ratingLabel(score)
}

/** From this measured share on the total may carry a rating; GentleHub uses the same limit. */
const FULL_RESULT_COVERAGE = 70

/** With too many gaps the number is only a partial result, and no overall rating is shown. */
export function isComplete({ areas, coverage }: Coverage): boolean {
  return typeof coverage === 'number' ? coverage >= FULL_RESULT_COVERAGE : areas.every((area) => typeof area.score === 'number')
}

export function overallLabel(result: Coverage & { score: number }): string {
  return isComplete(result) ? ratingLabel(result.score) : 'vorläufiges Teilergebnis'
}

/** "25 von 64 Seiten geprüft" */
export function pagesLabel({ pages, knownPages }: { pages: number; knownPages?: number | null }): string {
  if (knownPages && knownPages > pages) return `${pages} von ${knownPages} Seiten geprüft`
  return pages === 1 ? 'Eine Seite geprüft' : `${pages} Seiten geprüft`
}

/** Explains the gaps next to the total. */
export function coverageNote(result: Coverage): string | null {
  const missing = result.areas.filter((area) => typeof area.score !== 'number').map((area) => area.title)
  const names = missing.length > 0 ? ` Nicht ausreichend messbar: ${missing.join(', ')}.` : ''
  if (!isComplete(result)) return `Für eine Gesamtbewertung fehlen zu viele Messwerte. Die Punktzahl gilt nur für den geprüften Teil.${names}`
  if (typeof result.coverage === 'number' && result.coverage < 100) return `Die Punktzahl gilt für den geprüften Teil. Was wir nicht messen konnten, zählt weder positiv noch negativ.${names}`
  return null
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
