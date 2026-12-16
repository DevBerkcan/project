import type { FaqItem } from './faqContent'

export const websiteCheckAreas = [
  {
    heading: 'Technisches SEO',
    text: 'Sitemap, Indexierung, Hauptadressen, interne Links und Fehlerseiten: Kann Google alle wichtigen Seiten finden?',
  },
  {
    heading: 'Inhalte',
    text: 'Seitentitel, Überschriften, Textumfang und fast gleiche Seiten: Ist klar, worum es auf jeder Seite geht?',
  },
  {
    heading: 'Grundlagen für KI-Sichtbarkeit (GEO)',
    text: 'Lesbarkeit für KI-Crawler, eindeutige Unternehmensdaten, Autoren, Quellen und offizielle Profile. Ob ChatGPT oder Gemini Sie tatsächlich nennen, weisen wir als ungeprüft aus.',
  },
  {
    heading: 'Direkte Antworten (AEO)',
    text: 'Kundenfragen als Überschrift, kurze Antworten, FAQ und verständliche Struktur: Lässt sich eine Antwort direkt übernehmen?',
  },
  {
    heading: 'Mobile Ladezeit',
    text: 'Google Lighthouse lädt Ihre Startseite wie ein Smartphone und misst, wie lange Besucher auf den Inhalt warten.',
  },
  {
    heading: 'Barrierefreiheit',
    text: 'Automatische Tests für Kontraste, Beschriftungen und Alternativtexte. Die Bedienung per Tastatur muss ein Mensch prüfen.',
  },
  {
    heading: 'Lokale Auffindbarkeit',
    text: 'Anschrift, Telefonnummer, Standortdaten und Ortsbezug auf Ihrer Website. Ihr Google-Unternehmensprofil rufen wir nicht ab.',
  },
] as const

export const websiteCheckFaqs: FaqItem[] = [
  {
    question: 'Was kostet der Website-Check?',
    answer: 'Nichts. Das Ergebnis sehen Sie sofort und ohne Anmeldung. Für den ausführlichen Bericht als PDF brauchen wir nur Ihren Namen und Ihre E-Mail-Adresse.',
  },
  {
    question: 'Wie lange dauert die Prüfung?',
    answer: 'Meist ein bis zwei Minuten. Bei langsamen Websites oder vielen gleichzeitigen Prüfungen kann es einige Minuten dauern.',
  },
  {
    question: 'Verändert der Check etwas an meiner Website?',
    answer: 'Nein. Wir rufen nur öffentliche Seiten ab, so wie ein normaler Besucher. Geprüft werden bis zu 75 Seiten. Ist die Website größer, wählen wir Seiten aus allen Bereichen aus.',
  },
  {
    question: 'Wie entsteht die Punktzahl?',
    answer: 'Jeder Bereich besteht aus einzelnen, gewichteten Prüfungen. Technisches SEO und GEO zählen je 20 Prozent, Inhalte, AEO und Ladezeit je 15, Barrierefreiheit 10 und lokale Auffindbarkeit 5. Ladezeit und automatische Barrierefreiheitstests stammen von Google Lighthouse, der Rest ist unsere eigene Bewertung und kein offizieller Google-Wert.',
  },
  {
    question: 'Was bedeutet die Messabdeckung?',
    answer: 'Sie zeigt, welchen Anteil der Bewertung wir wirklich messen konnten. Ungeprüfte Punkte zählen weder positiv noch negativ. Liegt die Abdeckung unter 70 Prozent, zeigen wir nur ein vorläufiges Teilergebnis.',
  },
  {
    question: 'Prüft der Check, ob ChatGPT mein Unternehmen nennt?',
    answer: 'Nein. Der Check prüft die Voraussetzungen auf Ihrer Website. Tatsächliche Nennungen lassen sich nur beurteilen, wenn man typische Kundenfragen wiederholt in jedem Dienst stellt. Dieser Punkt erscheint deshalb als ungeprüft.',
  },
  {
    question: 'Ist meine Website nach einem guten Ergebnis barrierefrei im Sinne des BFSG?',
    answer: 'Das lässt sich daraus nicht ableiten. Automatische Tests finden nur einen Teil der Barrieren. Für eine belastbare Aussage braucht es zusätzlich eine manuelle Prüfung.',
  },
  {
    question: 'Bekomme ich danach Werbung?',
    answer: 'Nein. Sie erhalten nur den angeforderten Bericht. Zu einem Gespräch melden wir uns nur, wenn Sie das im Formular auswählen.',
  },
]
