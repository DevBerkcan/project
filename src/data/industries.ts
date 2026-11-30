import type { FaqItem } from './faqContent'

export interface IndustryPage {
  slug: string
  /** Short name used in breadcrumbs and navigation. */
  name: string
  /** Descriptive anchor text for links from other pages. */
  linkText: string
  seoTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  lead: string
  challenges: { heading: string; text: string }[]
  /** Section on published case studies, written as running text with inline links. */
  casesHeading: string
  casesIntro: string
  cases: IndustryCase[]
  /** Service ids from siteContent that solve the challenges above. */
  serviceIds: string[]
  /** Real, published case studies only. */
  projectSlugs: string[]
  postSlugs: string[]
  faqs: FaqItem[]
}

export interface IndustryCase {
  /** Case-study slug from `workProjects`; the label above the heading is taken from it. */
  projectSlug: string
  heading: string
  /** May contain inline links as `[Linktext](/pfad)`. */
  paragraphs: string[]
}

// Only industries with published case studies get a page; no claims beyond those projects.
export const industries: IndustryPage[] = [
  {
    slug: 'beauty-kosmetik',
    name: 'Beauty & Kosmetik',
    linkText: 'Webdesign & Software für Kosmetikstudios',
    seoTitle: 'Webdesign & Websites für Kosmetikstudios | Gentle Group Studios',
    metaDescription:
      'Webdesign für Kosmetikstudios: Website mit Online-Terminbuchung und digitalem Preisrechner – aus Wuppertal, Praxisbeispiel Skinbloom Aesthetics.',
    eyebrow: 'Branche — Beauty & Kosmetik',
    h1: 'Webdesign für Kosmetikstudios: Websites, die zur Buchung führen',
    lead:
      'Die Website Ihres Kosmetikstudios soll Behandlungen verständlich erklären, auf dem Smartphone schnell funktionieren und Interessierte ohne Umweg zum Termin führen. Wir verbinden Webdesign mit den Werkzeugen, die ein Studio im Alltag braucht: Online-Terminbuchung, interne Studioverwaltung und einen Preisrechner, der Kostenvoranschläge als PDF erstellt. Entwickelt in Wuppertal für Kosmetik-, Beauty- und Ästhetikstudios.',
    casesHeading: 'Online-Buchung und Preisrechner in der Praxis: Skinbloom Aesthetics',
    casesIntro:
      'Für das Ästhetikstudio Skinbloom Aesthetics haben wir zwei Werkzeuge entwickelt, die zeigen, wie eine Studio-Website mehr leisten kann als eine digitale Visitenkarte.',
    cases: [
      {
        projectSlug: 'skinbloom-buchungssystem',
        heading: 'Online-Terminbuchung mit interner Studioverwaltung',
        paragraphs: [
          'Für Skinbloom haben wir ein [individuelles Buchungssystem mit Studioverwaltung](/projekte/skinbloom-buchungssystem) entwickelt. Kundinnen und Kunden wählen online selbst die gewünschte Leistung und die passende Mitarbeiterin oder den passenden Mitarbeiter aus. Der Termin landet direkt in der internen Verwaltung, in der das Studio Termine, Leistungen, Zeitblockierungen, Mitarbeitende und Kundendaten zentral pflegt.',
          'Mitarbeitende erhalten einen eigenen Kalenderzugang, der auf ihre Termine begrenzt ist. Die Studioleitung behält den Gesamtüberblick, ohne Termine aus Telefon, Messenger und Papierkalender zusammenführen zu müssen.',
          'Auf Ihrer Studio-Website lässt sich eine solche Buchung von jeder Behandlungsseite aus verlinken. So kommen Interessierte vom Lesen direkt zum passenden Termin.',
        ],
      },
      {
        projectSlug: 'skinbloom-preisrechner',
        heading: 'Preisrechner mit Kostenvoranschlag als PDF',
        paragraphs: [
          'Ästhetische Behandlungen setzen sich oft aus mehreren Leistungen zusammen. Für Skinbloom haben wir deshalb einen [digitalen Preisrechner mit PDF-Kostenvoranschlag](/projekte/skinbloom-preisrechner) entwickelt. Das Studio pflegt Kunden, Leistungen, Kategorien und Preise an einer Stelle; aus den ausgewählten Leistungen berechnet das System den Gesamtpreis und erstellt einen individuellen Kostenvoranschlag als PDF.',
          'Damit ersetzt eine transparente, wiederholbare Preisberechnung die manuelle Einzelkalkulation für jede Kundin und jeden Kunden.',
        ],
      },
    ],
    challenges: [
      {
        heading: 'Die Website führt nicht zur Buchung',
        text: 'Viele Studio-Websites zeigen Bilder und Öffnungszeiten, beantworten aber nicht die Fragen vor einer Buchung: Welche Behandlung passt, wie läuft sie ab, womit muss ich rechnen? Wir gliedern Ihre Website entlang Ihrer Behandlungen, optimieren sie für Smartphones und kurze Ladezeiten und führen von jeder Behandlung direkt in die Online-Buchung oder zur Anfrage.',
      },
      {
        heading: 'Ihr Studio wird in der Suche kaum gefunden',
        text: 'Wer ein Kosmetikstudio sucht, entscheidet häufig in den ersten Suchergebnissen. Eigene Seiten für Ihre Behandlungen, eine klare Seitenstruktur, saubere Metadaten und strukturierte Daten zu Ihrem Studio schaffen die technische Grundlage dafür, bei Google gefunden zu werden.',
      },
      {
        heading: 'Termine laufen über Telefon, Messenger und Kalender',
        text: 'Ein individuelles Buchungssystem lässt Kundinnen und Kunden Leistung und Mitarbeitende selbst online wählen. Termine, Zeitblockierungen und Kundendaten liegen anschließend zentral in einer Verwaltung statt in mehreren Kanälen.',
      },
      {
        heading: 'Jede Behandlung wird einzeln kalkuliert',
        text: 'Ein digitaler Preisrechner stellt Behandlungskosten aus gepflegten Leistungen, Kategorien und Preisen zusammen und erzeugt daraus einen Kostenvoranschlag als PDF. Das macht Preise nachvollziehbar und spart wiederholte Handarbeit.',
      },
    ],
    serviceIds: ['web', 'booking', 'software'],
    projectSlugs: ['skinbloom-buchungssystem', 'skinbloom-preisrechner'],
    postSlugs: ['digitale-buchungssysteme-fuer-dienstleister', 'digitale-preisrechner-vom-angebot-zum-pdf'],
    faqs: [
      {
        question: 'Was gehört auf die Website eines Kosmetikstudios?',
        answer:
          'Verständliche Seiten zu Ihren Behandlungen mit Ablauf und Hinweisen, Informationen zum Studio und Team, Anfahrt und Öffnungszeiten sowie ein klarer Weg zur Buchung oder Anfrage. Dazu kommen eine schnelle, mobil optimierte Umsetzung und eine Struktur, die Suchmaschinen gut erfassen können.',
      },
      {
        question: 'Brauchen wir ein eigenes Buchungssystem oder reicht ein Standard-Tool?',
        answer:
          'Ein Standard-Tool reicht, solange Ihre Abläufe zu dessen Vorgaben passen. Ein individuelles System lohnt sich, wenn Buchung, interne Verwaltung, Mitarbeiterrollen oder Preisberechnung so zusammenspielen müssen, wie Ihr Studio tatsächlich arbeitet.',
      },
      {
        question: 'Kann die Online-Buchung in unsere bestehende Website eingebunden werden?',
        answer:
          'Ja. Die Buchung kann als eigener Bereich laufen und von Ihrer Website verlinkt oder eingebunden werden. Ob wir dafür Ihre bestehende Website anpassen oder eine neue entwickeln, klären wir im kostenlosen Erstgespräch.',
      },
      {
        question: 'Für welche Studios eignen sich diese Lösungen?',
        answer:
          'Für Kosmetik-, Beauty- und Ästhetikstudios sowie andere terminbasierte Dienstleister mit mehreren Leistungen und Mitarbeitenden, zum Beispiel Friseur- oder Barbersalons.',
      },
    ],
  },
]

export function findIndustry(slug: string): IndustryPage | undefined {
  return industries.find((industry) => industry.slug === slug)
}
