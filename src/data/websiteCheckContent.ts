import type { FaqItem } from './faqContent'

export const websiteCheckAreas = [
  {
    heading: 'Auffindbarkeit bei Google',
    text: 'Seitentitel, Beschreibungen, Überschriften, Sitemap, Weiterleitungen und defekte Links: Findet und versteht Google Ihre Seiten?',
  },
  {
    heading: 'Sichtbarkeit in KI-Antworten',
    text: 'Strukturierte Daten und der Zugang für KI-Crawler: Können ChatGPT, Gemini oder Perplexity Ihr Unternehmen als Quelle nutzen?',
  },
  {
    heading: 'Mobile Ladezeit',
    text: 'Google Lighthouse lädt Ihre Startseite wie ein Smartphone und misst, wie lange Besucher auf den Inhalt warten.',
  },
  {
    heading: 'Barrierefreiheit',
    text: 'Automatische Tests für Kontraste, Beschriftungen und Alternativtexte zeigen häufige Hürden für Besucher.',
  },
] as const

export const websiteCheckFaqs: FaqItem[] = [
  {
    question: 'Was kostet der Website-Check?',
    answer: 'Nichts. Das Ergebnis sehen Sie sofort und ohne Anmeldung. Für den ausführlichen Bericht als PDF brauchen wir nur Ihren Namen und Ihre E-Mail-Adresse.',
  },
  {
    question: 'Wie lange dauert die Prüfung?',
    answer: 'Meist unter einer Minute. Bei langsamen Websites oder vielen gleichzeitigen Prüfungen kann es einige Minuten dauern.',
  },
  {
    question: 'Verändert der Check etwas an meiner Website?',
    answer: 'Nein. Wir rufen nur öffentliche Seiten ab, so wie ein normaler Besucher. Geprüft werden die Startseite und bis zu neun weitere Seiten.',
  },
  {
    question: 'Wie entsteht die Punktzahl?',
    answer: 'Ladezeit und Barrierefreiheit sind Messwerte von Google Lighthouse. Auffindbarkeit und KI-Sichtbarkeit bewerten wir nach einer eigenen Gewichtung der gefundenen Punkte. Die Gesamtzahl fasst alle vier Bereiche zusammen und ist kein offizieller Google-Wert.',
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
