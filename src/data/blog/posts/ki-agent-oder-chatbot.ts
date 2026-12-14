import type { BlogPost } from '../types'

const post: BlogPost = {
  slug: 'ki-agent-oder-chatbot',
  title: 'KI-Agent oder Chatbot? Der Unterschied und wann Unternehmen welchen brauchen',
  seoTitle: 'KI-Agent oder Chatbot? Der Unterschied erklärt',
  category: 'KI',
  excerpt:
    'Ein Chatbot beantwortet Fragen, ein KI-Agent erledigt Aufgaben über mehrere Schritte und Systeme hinweg. Was beide unterscheidet, wo sie sinnvoll sind und welche Grenzen Sie von Anfang an festlegen sollten.',
  metaDescription:
    'KI-Agent oder Chatbot? Wie sich beide unterscheiden, welche Aufgaben sie im Unternehmen übernehmen können und warum menschliche Freigaben wichtig bleiben.',
  datePublished: '2026-12-13',
  relatedServiceIds: ['ai', 'powerplatform', 'software'],
  body: [
    {
      type: 'paragraph',
      text: 'Kurz gesagt: Ein Chatbot führt ein Gespräch. Er beantwortet Fragen, meist auf Grundlage festgelegter Inhalte. Ein KI-Agent verfolgt ein Ziel. Er kann Informationen aus mehreren Quellen abrufen, Werkzeuge und Schnittstellen nutzen und mehrere Arbeitsschritte nacheinander ausführen. Welcher Ansatz passt, hängt davon ab, ob Sie Auskünfte geben oder Arbeit abnehmen möchten.',
    },
    { type: 'heading', text: 'Was ein Chatbot leistet' },
    {
      type: 'paragraph',
      text: 'Ein Chatbot ist eine Gesprächsoberfläche, etwa auf der Website oder in Microsoft Teams. Moderne Chatbots verstehen frei formulierte Fragen und antworten in natürlicher Sprache. Gut eingesetzt beantworten sie wiederkehrende Fragen auf Basis freigegebener Inhalte, zum Beispiel aus Handbüchern, Produktinformationen oder internen Richtlinien, und nennen dabei ihre Quelle.',
    },
    {
      type: 'paragraph',
      text: 'Die Grenze: Ein Chatbot handelt nicht. Er bucht keinen Termin, legt keinen Datensatz an und stößt keinen Ablauf an, solange er nicht mit anderen Systemen verbunden ist.',
    },
    { type: 'heading', text: 'Was einen KI-Agenten ausmacht' },
    {
      type: 'list',
      items: [
        'Ziel statt einzelner Antwort: Der Agent bekommt eine Aufgabe, etwa „bereite für diese Anfrage einen Angebotsentwurf vor“.',
        'Werkzeuge: Er darf festgelegte Schnittstellen nutzen, etwa Daten im CRM nachschlagen, Dokumente lesen oder einen Entwurf anlegen.',
        'Mehrere Schritte: Er entscheidet innerhalb vorgegebener Grenzen, welcher Schritt als Nächstes sinnvoll ist.',
        'Kontext: Er arbeitet mit den Informationen aus dem bisherigen Ablauf weiter, statt jede Anfrage isoliert zu betrachten.',
      ],
    },
    { type: 'heading', text: 'Der Unterschied im Überblick' },
    {
      type: 'list',
      items: [
        'Aufgabe: Der Chatbot beantwortet Fragen; der Agent erledigt Arbeitsschritte.',
        'Zugriff: Der Chatbot liest meist nur freigegebene Inhalte; der Agent greift über Schnittstellen auf Systeme zu.',
        'Risiko: Eine falsche Chatbot-Antwort ist ärgerlich; eine falsche Agenten-Aktion kann Daten ändern. Deshalb braucht ein Agent engere Grenzen und Freigaben.',
        'Aufwand: Ein Chatbot auf Basis vorhandener Dokumente ist meist schneller umgesetzt; ein Agent erfordert die Anbindung der beteiligten Systeme.',
      ],
    },
    { type: 'heading', text: 'Typische Einsatzbereiche' },
    {
      type: 'list',
      items: [
        'Chatbot: Fragen zu Leistungen, Öffnungszeiten oder Abläufen beantworten; internes Wissen aus Handbüchern und Richtlinien auffindbar machen.',
        'KI-Agent: eingehende Anfragen einordnen, Kontaktdaten ins CRM übernehmen und einen Antwortentwurf vorbereiten.',
        'KI-Agent: Daten aus Bestellungen oder Rechnungen auslesen, mit vorhandenen Datensätzen abgleichen und Abweichungen markieren.',
        'Kombination: Ein Chatbot nimmt eine Anfrage entgegen, ein Agent erledigt im Hintergrund die nötigen Schritte und legt das Ergebnis zur Freigabe vor.',
      ],
    },
    { type: 'heading', text: 'Grenzen, die Sie von Anfang an festlegen sollten' },
    {
      type: 'list',
      items: [
        'Welche Systeme und Daten der Agent lesen darf – und welche er ändern darf.',
        'An welchen Stellen ein Mensch freigibt, bevor etwas das Unternehmen verlässt: Antworten, Angebote, Buchungen.',
        'Wie Entscheidungen nachvollziehbar protokolliert werden.',
        'Wo die Daten verarbeitet werden und welche Anbieter dafür in Frage kommen.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Nicht jeder Ablauf braucht KI. Folgt ein Prozess festen Regeln, ist eine klassische Automatisierung oft zuverlässiger und günstiger. Ein Agent lohnt sich dort, wo Texte, Dokumente oder uneinheitliche Anfragen verstanden werden müssen.',
    },
    { type: 'heading', text: 'Wie Sie anfangen' },
    {
      type: 'paragraph',
      text: 'Beginnen Sie mit einem einzelnen, klar abgegrenzten Ablauf, der heute regelmäßig Zeit kostet, und lassen Sie den Agenten zunächst nur Entwürfe vorbereiten. So sehen Sie schnell, wie gut die Ergebnisse sind, ohne dass etwas ungeprüft nach außen geht. Wie sich KI in vorhandene Systeme einfügt, beschreibt der Artikel [KI & Automatisierung in bestehenden Systemen](/blog/ki-automatisierung-bestehende-systeme). Wenn Ihr Unternehmen mit Microsoft 365 arbeitet, lohnt sich zusätzlich ein Blick auf die [Microsoft Power Platform](/leistungen/microsoft-power-platform).',
    },
    { type: 'link', text: 'KI-Automatisierung und KI-Agenten für Unternehmen', to: '/leistungen/ki-automatisierung' },
  ],
}

export default post
