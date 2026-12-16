// PDF report of the website check (pure JavaScript, no browser needed) and the mail that carries it.

import { PDFDocument, PDFOperator, PDFOperatorNames, StandardFonts, closePath, lineTo, moveTo, popGraphicsState, pushGraphicsState, rgb, setFillingColor, type PDFFont, type PDFPage, type RGB } from 'pdf-lib'
import { SEVERITY_LABELS, areaLabel, coverageNote, isComplete, overallLabel, pagesLabel, ratingLabel, type CheckSeverity, type WebsiteCheckReport } from '../src/lib/websiteCheck.js'
import { siteConfig } from '../src/lib/siteConfig.js'
import { routes } from '../src/lib/routes.js'
import { LOGO_PATH } from './_logoPath.js'

const A4: [number, number] = [595.28, 841.89]
const MARGIN = 48
const WIDTH = A4[0] - 2 * MARGIN
const BOTTOM = 64

const hex = (value: string): RGB => rgb(parseInt(value.slice(1, 3), 16) / 255, parseInt(value.slice(3, 5), 16) / 255, parseInt(value.slice(5, 7), 16) / 255)
const INK = hex('#010A30')
const MUTED = hex('#4D5370')
const LINE = hex('#D9D8E0')
const SURFACE = hex('#F0EFF4')
const LIGHT = hex('#F0EFF4')
const PRIMARY = hex('#01FFA9')
const SEVERITY_COLORS: Record<CheckSeverity, RGB> = { critical: hex('#B3261E'), warning: hex('#8A5300'), info: hex('#4D5370') }

const bookingUrl = `${siteConfig.url}${routes.contactBooking}`

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('de-DE', { dateStyle: 'long', timeZone: 'Europe/Berlin' }).format(new Date(iso))
}

const number = (value: number, digits: number) => value.toLocaleString('de-DE', { minimumFractionDigits: digits, maximumFractionDigits: digits })

/** Flowing text on A4 pages: keeps the cursor, wraps lines and starts new pages. */
class Writer {
  page!: PDFPage
  y = 0
  private readonly charset: Set<number>
  readonly doc: PDFDocument
  readonly regular: PDFFont
  readonly bold: PDFFont

  constructor(doc: PDFDocument, regular: PDFFont, bold: PDFFont) {
    this.doc = doc
    this.regular = regular
    this.bold = bold
    this.charset = new Set(regular.getCharacterSet())
    this.newPage()
  }

  newPage() {
    this.page = this.doc.addPage(A4)
    this.y = A4[1] - MARGIN
  }

  ensure(height: number) {
    if (this.y - height < BOTTOM) this.newPage()
  }

  /** Titles of the checked site may contain anything; the standard fonts only cover Western European characters. */
  clean(text: string): string {
    return [...text.normalize('NFC').replace(/\s+/g, ' ')].filter((char) => this.charset.has(char.codePointAt(0)!)).join('').trim()
  }

  wrap(text: string, font: PDFFont, size: number, width: number): string[] {
    const lines: string[] = []
    let line = ''
    const fits = (value: string) => font.widthOfTextAtSize(value, size) <= width
    for (let word of this.clean(text).split(' ')) {
      if (fits(line ? `${line} ${word}` : word)) {
        line = line ? `${line} ${word}` : word
        continue
      }
      if (line) lines.push(line)
      // Long web addresses have no spaces.
      while (!fits(word)) {
        let end = word.length - 1
        while (end > 1 && !fits(word.slice(0, end))) end--
        lines.push(word.slice(0, end))
        word = word.slice(end)
      }
      line = word
    }
    if (line) lines.push(line)
    return lines
  }

  text(text: string, options: { size?: number; font?: PDFFont; color?: RGB; x?: number; gap?: number; lineHeight?: number } = {}) {
    const { size = 10, font = this.regular, color = INK, x = MARGIN, gap = 0 } = options
    const lineHeight = options.lineHeight ?? size * 1.45
    for (const line of this.wrap(text, font, size, A4[0] - MARGIN - x)) {
      this.ensure(lineHeight)
      this.page.drawText(line, { x, y: this.y - size, size, font, color })
      this.y -= lineHeight
    }
    this.y -= gap
  }

  heading(text: string) {
    // Never leave a heading alone at the end of a page.
    this.ensure(90)
    this.y -= 14
    this.text(text, { size: 16, font: this.bold, gap: 8 })
  }

  rule() {
    this.page.drawLine({ start: { x: MARGIN, y: this.y }, end: { x: A4[0] - MARGIN, y: this.y }, thickness: 0.75, color: LINE })
  }
}

/** The official logo path (only M, L and Z commands), filled with the even-odd rule so the letters keep their holes. */
function drawLogo(page: PDFPage, x: number, top: number, height: number) {
  const scale = height / 729
  const operators: PDFOperator[] = [pushGraphicsState(), setFillingColor(PRIMARY)]
  for (const [, command, px, py] of LOGO_PATH.matchAll(/([MLZ])(?:(-?[\d.]+),(-?[\d.]+))?/g)) {
    if (command === 'Z') operators.push(closePath())
    else operators.push((command === 'M' ? moveTo : lineTo)(x + Number(px) * scale, top - Number(py) * scale))
  }
  operators.push(PDFOperator.of(PDFOperatorNames.FillEvenOdd), popGraphicsState())
  page.pushOperators(...operators)
}

export async function buildReportPdf({ host, result }: WebsiteCheckReport): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  doc.setTitle(`Website-Check ${host}`)
  doc.setAuthor(siteConfig.name)
  doc.setLanguage('de-DE')
  const w = new Writer(doc, await doc.embedFont(StandardFonts.Helvetica), await doc.embedFont(StandardFonts.HelveticaBold))

  // Cover band
  const band = 190
  w.page.drawRectangle({ x: 0, y: A4[1] - band, width: A4[0], height: band, color: INK })
  w.page.drawRectangle({ x: 0, y: A4[1] - band - 3, width: A4[0], height: 3, color: PRIMARY })
  drawLogo(w.page, A4[0] - MARGIN - 86, A4[1] - 36, 60)
  w.y = A4[1] - 44
  w.text('WEBSITE-CHECK', { size: 9, font: w.bold, color: PRIMARY, gap: 10 })
  const hostSize = [26, 20, 15, 11].find((size) => w.bold.widthOfTextAtSize(w.clean(host), size) <= WIDTH - 110) ?? 9
  w.page.drawText(w.clean(host), { x: MARGIN, y: w.y - hostSize, size: hostSize, font: w.bold, color: LIGHT })
  w.y -= 44
  w.page.drawText(String(result.score), { x: MARGIN, y: w.y - 40, size: 46, font: w.bold, color: LIGHT })
  const scoreWidth = w.bold.widthOfTextAtSize(String(result.score), 46)
  w.page.drawText(`von 100 Punkten · ${overallLabel(result)}`, { x: MARGIN + scoreWidth + 12, y: w.y - 24, size: 12, font: w.bold, color: LIGHT })
  const coverage = typeof result.coverage === 'number' ? ` · Messabdeckung ${result.coverage} %` : ''
  w.page.drawText(`${formatDate(result.checkedAt)} · ${pagesLabel(result)}${coverage}`, { x: MARGIN + scoreWidth + 12, y: w.y - 40, size: 10, font: w.regular, color: LIGHT })
  w.y = A4[1] - band - 26

  // Areas
  w.heading('Überblick')
  const note = coverageNote(result)
  if (note) w.text(note, { gap: 8, font: isComplete(result) ? w.regular : w.bold })
  for (const area of result.areas) {
    w.ensure(40)
    const score = area.score ?? null
    const value = score === null ? 'nicht ausreichend messbar' : `${score} · ${areaLabel(area)}`
    w.page.drawText(w.clean(area.title), { x: MARGIN, y: w.y - 10, size: 11, font: w.bold, color: INK })
    w.page.drawText(value, { x: A4[0] - MARGIN - w.bold.widthOfTextAtSize(value, 11), y: w.y - 10, size: 11, font: w.bold, color: INK })
    w.page.drawRectangle({ x: MARGIN, y: w.y - 21, width: WIDTH, height: 5, color: SURFACE })
    if (score) w.page.drawRectangle({ x: MARGIN, y: w.y - 21, width: (WIDTH * score) / 100, height: 5, color: INK })
    if (typeof area.weight === 'number') w.page.drawText(`Anteil am Gesamtergebnis ${area.weight} % · davon gemessen ${area.coverage ?? 0} %`, { x: MARGIN, y: w.y - 33, size: 8.5, font: w.regular, color: MUTED })
    w.y -= 44
  }
  w.text('Skala: 90–100 Hervorragend, 75–89 Gut, 60–74 Optimierungsbedarf, 40–59 Deutlicher Handlungsbedarf, 0–39 Kritisch. Bereiche, die zu weniger als 80 % gemessen sind, weisen wir als Teilergebnis aus.', { size: 8.5, color: MUTED })

  // To-do list: already sorted by what brings the most
  const rows = result.findings.slice(0, 10)
  if (rows.length > 0) {
    w.heading('Ihr Maßnahmenplan')
    w.text('Sortiert nach Wirkung auf das Ergebnis. Der Aufwand ist eine grobe Einschätzung und hängt von Ihrem System ab.', { color: MUTED, gap: 8 })
    const title = (key: string) => result.areas.find((area) => area.key === key)?.title ?? ''
    rows.forEach((finding, index) => {
      w.ensure(40)
      w.page.drawText(String(index + 1), { x: MARGIN, y: w.y - 12, size: 14, font: w.bold, color: INK })
      w.text(finding.title, { size: 11, font: w.bold, x: MARGIN + 28 })
      w.text([SEVERITY_LABELS[finding.severity], title(finding.area), finding.effort && `Aufwand ${finding.effort}`].filter(Boolean).join(' · '), { size: 8.5, x: MARGIN + 28, color: SEVERITY_COLORS[finding.severity], gap: 7 })
    })
    if (result.findings.length > rows.length) w.text(`${result.findings.length - rows.length} weitere Punkte stehen in den einzelnen Bereichen.`, { size: 8.5, color: MUTED })
  }

  // One evaluation per area
  for (const area of result.areas) {
    const findings = result.findings.filter((finding) => finding.area === area.key)
    const passed = (result.passed ?? []).filter((item) => item.area === area.key)
    const unchecked = (result.unchecked ?? []).filter((item) => item.area === area.key)
    if (findings.length + passed.length + unchecked.length === 0) continue
    w.heading(area.title)
    const measured = typeof area.coverage === 'number' ? ` · zu ${area.coverage} % gemessen` : ''
    w.text(typeof area.score === 'number' ? `${area.score} von 100 Punkten · ${areaLabel(area)}${measured}` : `Keine Punktzahl, weil zu wenig messbar war${measured}`, { font: w.bold, color: MUTED, gap: 8 })
    findings.forEach((finding, index) => {
      w.ensure(96)
      if (index > 0) {
        w.rule()
        w.y -= 10
      }
      const facts = [SEVERITY_LABELS[finding.severity], finding.effort && `Aufwand ${finding.effort}`, finding.count > 1 && `${finding.count} Fälle`].filter(Boolean).join(' · ')
      w.text(facts, { size: 8.5, font: w.bold, color: SEVERITY_COLORS[finding.severity] })
      w.text(finding.title, { size: 12, font: w.bold, gap: 2 })
      w.text(`Auswirkung: ${finding.why}`, { gap: 2 })
      if (finding.solution) w.text(`Lösung: ${finding.solution}`, { gap: 3 })
      for (const example of finding.examples) {
        const line = [example.url, example.detail].filter(Boolean).join(' – ')
        if (line) w.text(line, { size: 8.5, x: MARGIN + 12, color: MUTED })
      }
      if (finding.count > finding.examples.length && finding.examples.length > 0) w.text(`und ${finding.count - finding.examples.length} weitere`, { size: 8.5, x: MARGIN + 12, color: MUTED })
      w.y -= 8
    })
    if (passed.length > 0) {
      w.ensure(30)
      w.text(`In Ordnung: ${passed.map((item) => item.title).join(', ')}.`, { gap: 5 })
    }
    for (const item of unchecked) w.text(`Ungeprüft: ${item.title}. ${item.reason ?? ''}`, { color: MUTED, gap: 2 })
    w.y -= 6
  }

  // Load time
  if (result.performance) {
    const { lcpMs, cls, tbtMs, opportunities } = result.performance
    w.heading('Mobile Ladezeit im Detail')
    if (lcpMs) w.text(`Größtes Element sichtbar nach ${number(lcpMs / 1000, 1)} Sekunden (gut: bis 2,5)`)
    if (tbtMs !== null && tbtMs !== undefined) w.text(`Seite blockiert für ${number(tbtMs, 0)} Millisekunden (gut: bis 200)`)
    if (cls !== null && cls !== undefined) w.text(`Verschiebung des Layouts ${number(cls, 2)} (gut: bis 0,10)`)
    if (opportunities.length > 0) {
      w.y -= 6
      w.text('Größte Hebel laut Google:', { font: w.bold })
      for (const item of opportunities) w.text(`•  ${item}`, { x: MARGIN + 8 })
    }
  }

  // Accessibility
  if (result.accessibilityIssues.length > 0) {
    w.heading('Barrierefreiheit: nicht bestandene Tests')
    for (const issue of result.accessibilityIssues) w.text(`•  ${issue.replace(/`/g, '')}`, { x: MARGIN + 8 })
    w.y -= 4
  }
  if (result.areas.some((area) => area.key === 'accessibility' && area.score !== null && area.score !== undefined)) {
    w.text('Automatische Tests finden nur einen Teil der Barrieren. Dieses Ergebnis ist keine Aussage darüber, ob die Website gesetzliche Anforderungen wie das BFSG erfüllt.', { size: 8.5, color: MUTED })
  }

  // Method
  w.heading('So entsteht die Punktzahl')
  w.text('Jeder Bereich besteht aus gewichteten Einzelprüfungen. Die Punktzahl ist der erreichte Anteil der messbaren Punkte. Ungeprüfte Punkte zählen weder positiv noch negativ, sie senken nur die Messabdeckung. Prüfungen, die zu einer Website nicht passen, lassen wir weg.', { gap: 4 })
  w.text('Ladezeit und automatische Barrierefreiheitstests sind Messwerte von Google Lighthouse (Startseite, Mobilgerät). Alles andere ist unsere eigene Bewertung und kein offizieller Wert von Google oder einem KI-Anbieter.', { gap: 4 })

  // Next step
  w.heading('Ergebnis besprechen')
  w.text('Gerne gehen wir das Ergebnis mit Ihnen durch und sagen Ihnen, was sich zuerst lohnt. Das Erstgespräch ist kostenlos.', { gap: 6 })
  w.text(`Termin: ${bookingUrl}`)
  w.text(`E-Mail: ${siteConfig.email}`)
  w.text(`Telefon: ${siteConfig.phone.display}`, { gap: 10 })
  w.text(`Der Check ist eine automatische Momentaufnahme von höchstens 75 Seiten und ersetzt keine vollständige Prüfung.`, { size: 8.5, color: MUTED })

  const pages = doc.getPages()
  pages.forEach((page, index) => {
    page.drawText(`${siteConfig.name} · ${siteConfig.url.replace('https://', '')}`, { x: MARGIN, y: 32, size: 8, font: w.regular, color: MUTED })
    const label = `Seite ${index + 1} von ${pages.length}`
    page.drawText(label, { x: A4[0] - MARGIN - w.regular.widthOfTextAtSize(label, 8), y: 32, size: 8, font: w.regular, color: MUTED })
  })
  return doc.save()
}

export function buildReportMail({ host, result }: WebsiteCheckReport): { subject: string; text: string } {
  return {
    subject: `Ihr Website-Check für ${host}`,
    text: [
      'Guten Tag,',
      '',
      `im Anhang finden Sie den Bericht zum Website-Check für ${host}. ${isComplete(result) ? `Das Gesamtergebnis: ${result.score} von 100 Punkten (${ratingLabel(result.score)}).` : `Vorläufiges Teilergebnis: ${result.score} von 100 Punkten. Für eine Gesamtbewertung fehlen Messwerte, die Einzelheiten stehen im Bericht.`}`,
      '',
      `Wenn Sie das Ergebnis besprechen möchten, antworten Sie einfach auf diese E-Mail oder buchen Sie ein kostenloses Erstgespräch: ${bookingUrl}`,
      '',
      'Freundliche Grüße',
      siteConfig.name,
      `${siteConfig.location.streetAddress}, ${siteConfig.location.postalCode} ${siteConfig.location.locality}`,
      `${siteConfig.email} · ${siteConfig.phone.display}`,
      `Impressum: ${siteConfig.url}${routes.legal.impressum}`,
      '',
      'Sie erhalten diese E-Mail, weil der Bericht auf gentlegroup.de für Ihre Adresse angefordert wurde. Waren Sie das nicht, können Sie sie ignorieren oder uns zur Löschung Ihrer Adresse kurz antworten.',
    ].join('\n'),
  }
}
