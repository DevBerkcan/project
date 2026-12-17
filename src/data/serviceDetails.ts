import type { FaqItem } from './faqContent'

export interface DetailSection {
  heading: string
  paragraphs?: string[]
  items?: string[]
}

/**
 * Landing-page content for every entry in `allServices`.
 * Rules: no prices, no response-time promises, no invented results. Technology
 * names support the value proposition but never replace it.
 */
export interface ServiceDetail {
  seoTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  lead: string
  sections: DetailSection[]
  technologies?: string[]
  faqs: FaqItem[]
  relatedIds: string[]
}

export const serviceDetails: Record<string, ServiceDetail> = {
  software: {
    seoTitle: 'Individualsoftware aus Wuppertal für NRW | Gentle Group Studios',
    metaDescription:
      'Individualsoftware aus Wuppertal: Business-Software, Portale und Schnittstellen für Unternehmen in NRW – mit Analyse, Etappen und Betrieb.',
    eyebrow: 'Leistung 01 — Softwareentwicklung',
    h1: 'Softwareagentur aus Wuppertal für individuelle Softwareentwicklung',
    lead:
      'Wenn wichtige Abläufe über Excel-Listen, E-Mails und mehrere Programme laufen oder Standardsoftware Ihren Prozess nur mit Umwegen abbildet, entwickeln wir eine Individualsoftware, die genau zu Ihrem Unternehmen passt. Als Softwareagentur aus Wuppertal begleiten wir Unternehmen in Wuppertal und ganz NRW von der ersten Analyse über die Umsetzung bis zum laufenden Betrieb – remote und bei Bedarf vor Ort.',
    sections: [
      {
        heading: 'Welche Probleme individuelle Software löst',
        items: [
          'Daten werden mehrfach erfasst: Dieselben Informationen wandern von Hand aus E-Mails in Tabellen und von dort in weitere Programme.',
          'Der aktuelle Stand fehlt: Ob ein Auftrag, eine Bestellung oder ein Termin erledigt ist, steckt in verschiedenen Werkzeugen und Köpfen.',
          'Standardsoftware passt nur halb: Ein Teil des Prozesses läuft im Programm, der Rest in Zusatzlisten und Workarounds.',
          'Kunden, Partner oder Fahrer brauchen Zugriff: Sie sollen Daten selbst einsehen oder eingeben – aber nur das, was ihre Rolle betrifft.',
          'Systeme sprechen nicht miteinander: Buchhaltung, Shop, CRM oder Microsoft 365 tauschen keine Daten aus.',
        ],
      },
      {
        heading: 'Wofür Sie uns anfragen können',
        items: [
          'Business-Software und interne Verwaltungssysteme, die Ihre Abläufe abbilden',
          'Kunden- und Partnerportale mit Rollen und Rechten – worauf es dabei ankommt, beschreibt der Artikel [Kundenportal entwickeln lassen](/blog/kundenportal-entwickeln-lassen)',
          'Dashboards, die relevante Daten an einem Ort zusammenführen',
          'Schnittstellen (APIs) und Integrationen zu bestehenden Systemen, mehr dazu im Artikel [Schnittstellen und API-Entwicklung](/blog/schnittstellen-api-entwicklung)',
          'Die Ablösung gewachsener Excel- oder Access-Lösungen durch eine wartbare Anwendung – wie das gelingt, zeigt unser Artikel [Excel durch individuelle Software ersetzen](/blog/excel-durch-individuelle-software-ersetzen)',
          'Betrieb und Weiterentwicklung Ihrer Software nach dem Launch',
        ],
      },
      {
        heading: 'Aus der Praxis: Catering-Software für Daily Gourmet',
        paragraphs: [
          'Bei Daily Gourmet liefen Speiseplanung, Bestellungen, Produktion, Einkauf und Auslieferung als getrennte Abläufe. Wir haben eine [individuelle Catering-Software für Daily Gourmet](/projekte/daily-gourmet) entwickelt, die alle Schritte in einem zentralen System verbindet: Speisepläne werden wöchentlich veröffentlicht, Einrichtungen bestellen ihre Portionen, das System berechnet den Zutatenbedarf und unterstützt die Planung der Lieferrouten.',
          'Das Ergebnis ist ein durchgängiger digitaler Prozess mit einer zentralen Datenbasis statt mehrerer getrennter Werkzeuge. Weitere Beispiele nach Branche finden Sie auf unseren Seiten zu [Logistiksoftware](/branchen/logistik-transport) und [Catering-Software](/branchen/catering-gemeinschaftsverpflegung).',
        ],
      },
      {
        heading: 'So läuft ein Softwareprojekt ab',
        items: [
          'Kostenloses Erstgespräch: Per Video oder Telefon klären wir Ziel, Ausgangslage und Rahmen Ihres Vorhabens. Wie die Zusammenarbeit auch ohne Büro in Ihrer Nähe gelingt, beschreibt der Artikel [Ortsunabhängige Softwareentwicklung](/blog/ortsunabhaengige-softwareentwicklung-nrw).',
          'Analyse: Wir sehen uns den Ablauf an, den die Software unterstützen soll – wer damit arbeitet, wo welche Daten entstehen und welche Systeme beteiligt sind.',
          'Konzeption: Daraus entsteht ein Konzept mit klarem Umfang, Prioritäten und einer Einschätzung des Aufwands.',
          'Design und Entwicklung in Etappen: Sie sehen regelmäßig funktionierende Zwischenstände und entscheiden auf dieser Grundlage über die nächsten Schritte.',
          'Qualitätssicherung und Launch: Wir testen die Anwendung, übernehmen bei Bedarf Bestandsdaten und begleiten den Start.',
          'Betrieb und Weiterentwicklung: Nach dem Launch bleiben wir für Hosting, Updates und neue Funktionen ansprechbar.',
        ],
      },
      {
        heading: 'Was individuelle Software kostet',
        paragraphs: [
          'Die Kosten hängen vor allem vom Umfang des Ablaufs, der Zahl der Nutzerrollen, den nötigen Schnittstellen und den Plattformen ab. Welche Faktoren den Preis treiben und wie Sie ihn steuern, erklären wir im Artikel [Was kostet individuelle Software?](/blog/was-kostet-individuelle-software)',
          'Eine belastbare Einschätzung für Ihr Vorhaben erhalten Sie nach dem kostenlosen Erstgespräch und einer kurzen Analyse – auf Grundlage Ihres Ablaufs statt pauschaler Preise.',
        ],
      },
      {
        heading: 'Software, die Ihnen gehört',
        paragraphs: [
          'Individuelle Software ist kein Mietprodukt, dessen Funktionsumfang ein Anbieter festlegt. Sie entscheiden, welche Funktionen als Nächstes entstehen, und die Lösung kann mit Ihrem Unternehmen wachsen. Eine saubere Architektur und Dokumentation sorgen dafür, dass das System auch langfristig wartbar bleibt.',
        ],
      },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'REST-APIs', 'Relationale Datenbanken', 'Microsoft Azure'],
    faqs: [
      {
        question: 'Was kostet individuelle Softwareentwicklung?',
        answer:
          'Das hängt vor allem vom Funktionsumfang, der Anzahl der Nutzerrollen und den nötigen Integrationen ab. Nach einem kostenlosen Erstgespräch und einer kurzen Analyse erhalten Sie eine Einschätzung, die auf Ihrem konkreten Vorhaben beruht statt auf Pauschalpreisen.',
      },
      {
        question: 'Arbeiten Sie nur für Unternehmen aus Wuppertal?',
        answer:
          'Nein. Unser Sitz ist in Wuppertal, wir arbeiten für Unternehmen in ganz NRW und setzen Softwareprojekte auch deutschlandweit um – remote und bei Bedarf vor Ort.',
      },
      {
        question: 'Können bestehende Systeme angebunden werden?',
        answer:
          'Ja, sofern die Systeme eine Schnittstelle oder einen Datenexport anbieten. Wir prüfen in der Analyse, welche Daten ausgetauscht werden müssen und wie die Anbindung zuverlässig gelingt.',
      },
      {
        question: 'Wann ist Standardsoftware die bessere Wahl?',
        answer:
          'Wenn ein etabliertes Produkt Ihren Prozess ohne große Umwege abdeckt, ist es meist schneller und günstiger. Individuelle Software lohnt sich dort, wo Ihr Ablauf ein echter Unterschied ist oder Standardlösungen dauerhaft manuelle Zusatzarbeit erzeugen.',
      },
    ],
    relatedIds: ['webapp', 'crm', 'booking', 'operations'],
  },

  web: {
    seoTitle: 'Webdesign Wuppertal & Website-Erstellung | Gentle Group Studios',
    metaDescription:
      'Webdesign aus Wuppertal: Website erstellen lassen mit Strategie, UX/UI-Design und Entwicklung – schnell, barrierearm und gut auffindbar. Für NRW.',
    eyebrow: 'Leistung 02 — Websites',
    h1: 'Webdesign aus Wuppertal: Website erstellen lassen',
    lead:
      'Eine Unternehmenswebsite soll verständlich erklären, was Sie anbieten, und Interessenten zu einer Anfrage führen. Als Webdesign-Studio aus Wuppertal verbinden wir Strategie, Design und Entwicklung zu Websites, die schnell laden, auf allen Geräten funktionieren und gefunden werden. Sie haben von der ersten Struktur bis zum Launch feste Ansprechpartner – für Unternehmen in Wuppertal und ganz NRW, remote und bei Bedarf vor Ort.',
    sections: [
      {
        heading: 'Typische Ausgangslagen',
        items: [
          'Die bestehende Website wirkt veraltet und spiegelt Ihr heutiges Angebot nicht mehr wider.',
          'Besucher finden nicht schnell genug, was Sie anbieten und wie sie Kontakt aufnehmen.',
          'Die Seite lädt langsam, ist mobil schwer zu bedienen oder wird in Suchmaschinen kaum gefunden.',
          'Inhalte lassen sich nur umständlich pflegen oder erweitern.',
        ],
      },
      {
        heading: 'Was zu einer Website von uns gehört',
        items: [
          'Strategie und Seitenstruktur, abgeleitet aus Ihren Zielgruppen und Zielen',
          'UX/UI-Design und, wo sinnvoll, ein wiederverwendbares [Designsystem](/blog/ux-ui-designsysteme-strategie-vor-pixeln)',
          'Responsive Entwicklung mit Fokus auf Ladezeit und Core Web Vitals',
          'Technisches SEO: saubere Metadaten, strukturierte Daten, Sitemap und Canonicals',
          'Barrierearme Umsetzung mit semantischem HTML, Tastaturbedienung und ausreichenden Kontrasten – warum sich das früh lohnt, zeigt unser Artikel [Barrierefreiheit im Web](/blog/barrierefreiheit-im-web-warum-frueh-mitdenken)',
          'Klare Kontaktwege und Anfrageformulare',
        ],
      },
      {
        heading: 'Website erstellen lassen: So läuft es ab',
        items: [
          'Kostenloses Erstgespräch: Wir klären Ziel, Zielgruppen, Umfang und den Stand Ihrer heutigen Website.',
          'Struktur und Inhalte: Wir legen fest, welche Seiten es gibt, welche Fragen sie beantworten und wohin sie Besucher führen.',
          'Design: Sie sehen Entwürfe der wichtigsten Seiten auf Desktop und Smartphone, bevor entwickelt wird.',
          'Entwicklung: Wir setzen die Website schnell, barrierearm und suchmaschinenfreundlich um.',
          'Launch: Wir übernehmen Inhalte, richten Weiterleitungen alter Adressen ein und reichen die Sitemap bei Google ein.',
          'Nach dem Launch: Auf Wunsch übernehmen wir Hosting, Updates und Erweiterungen.',
        ],
      },
      {
        heading: 'Neue Website oder Relaunch?',
        paragraphs: [
          'Das hängt vom Zustand Ihrer jetzigen Website ab: Oft reicht ein gezielter Relaunch statt eines Neubaus. Wenn Sie bereits eine Website haben, muss nicht immer alles neu entstehen. Manchmal reicht es, Inhalte und Struktur gezielt zu überarbeiten. Woran Sie erkennen, dass sich ein kompletter Neustart lohnt, und wie Ihre Rankings dabei erhalten bleiben, beschreibt unser Artikel [Website-Relaunch: Wann er sich lohnt](/blog/website-relaunch-wann-er-sich-lohnt).',
        ],
      },
      {
        heading: 'Mehr als eine digitale Visitenkarte',
        paragraphs: [
          'Eine Website kann mit Ihrem Geschäft mitwachsen. Für das Ästhetikstudio Skinbloom Aesthetics haben wir zum Beispiel ein [Buchungssystem mit Studioverwaltung](/projekte/skinbloom-buchungssystem) entwickelt, auf das Interessierte direkt zugreifen können. Wie das für Studios aussieht, zeigt unsere Seite [Webdesign für Kosmetikstudios](/branchen/beauty-kosmetik).',
          'Ob Online-Buchung, Kundenbereich oder Preisrechner: Wenn solche Funktionen absehbar sind, planen wir die Website von Anfang an so, dass sie sich später ohne Neubeginn erweitern lässt.',
        ],
      },
      {
        heading: 'Was Sie für den Start vorbereiten können',
        items: [
          'Ihr Ziel: Was sollen Besucher auf der Website tun – anrufen, anfragen, buchen oder sich informieren?',
          'Ihre Leistungen und Zielgruppen, gern als Stichpunkte',
          'Vorhandene Texte, Bilder und Ihr Logo',
          'Zugänge zu Domain, bisherigem Hosting und, falls vorhanden, zur Google Search Console',
        ],
      },
      {
        heading: 'Modern entwickelt statt nur gestaltet',
        paragraphs: [
          'Wir setzen Websites bevorzugt mit Next.js und React um. Dadurch lassen sich Inhalte vorab rendern, Seiten laden schnell, und die Website kann später um Funktionen wie Buchung, Kundenbereiche oder Rechner erweitert werden, ohne neu zu beginnen.',
          'Wenn ein klassisches Content-Management-System für Ihr Team der bessere Weg ist, sagen wir das offen. Entscheidend ist, dass Sie Ihre Inhalte pflegen können und die Website ihr Ziel erfüllt.',
        ],
      },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel', 'Schema.org'],
    faqs: [
      {
        question: 'Was kostet eine professionelle Website?',
        answer:
          'Der Aufwand hängt von der Anzahl der Seiten, dem Designumfang, den Inhalten und zusätzlichen Funktionen ab. Nach einem kostenlosen Erstgespräch erhalten Sie ein Angebot, das auf Ihren konkreten Anforderungen basiert.',
      },
      {
        question: 'Ist SEO im Website-Projekt enthalten?',
        answer:
          'Technisches SEO gehört zu jeder Website, die wir entwickeln: Seitenstruktur, Metadaten, strukturierte Daten, Ladezeit und eine saubere Indexierung. Laufende Content- oder Kampagnenarbeit stimmen wir bei Bedarf separat ab.',
      },
      {
        question: 'Warum Next.js statt WordPress?',
        answer:
          'Next.js eignet sich besonders, wenn Ladezeit, individuelle Gestaltung und spätere Erweiterungen wichtig sind. WordPress kann sinnvoll sein, wenn viele Personen ohne technische Unterstützung Inhalte pflegen. Wir empfehlen die Lösung, die zu Ihrem Team passt.',
      },
      {
        question: 'Arbeiten Sie nur für Unternehmen aus Wuppertal?',
        answer:
          'Nein. Unser Sitz ist in Wuppertal, wir erstellen Websites für Unternehmen in ganz NRW und darüber hinaus. Abstimmungen laufen per Video oder Telefon und bei Bedarf persönlich vor Ort.',
      },
      {
        question: 'Können wir die Inhalte nach dem Launch selbst ändern?',
        answer:
          'Das klären wir zu Beginn. Wenn Ihr Team Inhalte regelmäßig selbst pflegen möchte, planen wir eine passende Pflegemöglichkeit ein. Alternativ übernehmen wir Änderungen für Sie.',
      },
    ],
    relatedIds: ['webapp', 'booking', 'operations'],
  },

  ai: {
    seoTitle: 'KI-Automatisierung für Unternehmen in NRW | Gentle Group Studios',
    metaDescription:
      'KI-Automatisierung aus Wuppertal: Anfragen vorsortieren, Belege auslesen, Angebote erstellen – mit Ihren Systemen und menschlicher Freigabe.',
    eyebrow: 'Leistung 03 — KI & Automatisierung',
    h1: 'KI-Automatisierung und KI-Agenten für Unternehmen',
    lead:
      'Viele Teams verlieren täglich Zeit mit wiederkehrenden Aufgaben: Anfragen sortieren, Daten übertragen, Dokumente erstellen. Wir automatisieren solche Abläufe auf Basis Ihrer bestehenden Systeme und setzen KI dort ein, wo sie Texte und Dokumente zuverlässig verarbeitet – mit einer menschlichen Freigabe an den Stellen, an denen es darauf ankommt. Von Wuppertal aus arbeiten wir für Unternehmen in ganz NRW – remote und bei Bedarf vor Ort.',
    sections: [
      {
        heading: 'Eingehende Anfragen vorsortieren',
        items: [
          'Bisher manuell: Jemand liest jede E-Mail und jede Formularanfrage, ordnet sie einem Thema zu, überträgt die Kontaktdaten ins CRM und leitet sie weiter.',
          'Beteiligte Systeme: E-Mail-Postfach (zum Beispiel Microsoft 365) oder Website-Formular, ein KI-Dienst über eine Schnittstelle zum Einordnen und Auslesen, Ihr CRM.',
          'Menschliche Freigabe: Die KI erstellt Zuordnung und Antwortentwurf; versendet wird erst, wenn eine Mitarbeiterin oder ein Mitarbeiter geprüft hat. Unklare Fälle landen in einer Prüfliste.',
        ],
      },
      {
        heading: 'Belege und Dokumente auslesen',
        items: [
          'Bisher manuell: Daten aus Bestellungen, Lieferscheinen oder Rechnungen werden abgetippt und in ein anderes System übertragen.',
          'Beteiligte Systeme: Postfach oder Upload-Bereich, ein KI-Dienst zur Dokumenterkennung und das Zielsystem – etwa Ihre Datenbank, Ihr ERP oder Ihre Buchhaltung – über eine Schnittstelle.',
          'Menschliche Freigabe: Unsichere oder abweichende Werte werden markiert und von Ihrem Team bestätigt, bevor sie gebucht oder weiterverarbeitet werden.',
        ],
      },
      {
        heading: 'Angebote und Dokumente erstellen',
        items: [
          'Bisher manuell: Angebote, Kostenvoranschläge oder Berichte werden jedes Mal aus Vorlagen und Preislisten zusammenkopiert.',
          'Beteiligte Systeme: Ihre gepflegten Leistungen und Preise in einer Datenbank oder im CRM, eine automatische PDF-Erstellung und der Versand per E-Mail. Wie die regelbasierte PDF-Erstellung ohne KI funktioniert, zeigt der [Preisrechner mit PDF-Kostenvoranschlag für Skinbloom](/projekte/skinbloom-preisrechner); KI kann ergänzend Begleittexte vorformulieren.',
          'Menschliche Freigabe: Preise und Inhalte gibt Ihr Team frei, bevor das Dokument das Haus verlässt.',
        ],
      },
      {
        heading: 'Daten zwischen Systemen abgleichen',
        items: [
          'Bisher manuell: Kunden- und Auftragsdaten werden aus einem Formular oder einer Tabelle in CRM, Excel und Teams-Kanäle übertragen.',
          'Beteiligte Systeme: Power Automate, Webhooks oder REST-APIs zwischen Website, CRM und Microsoft 365, zum Beispiel SharePoint, Excel und Teams.',
          'Menschliche Freigabe: Bei festen Regeln meist nicht nötig. Fehler und mögliche Dubletten meldet der Ablauf an eine verantwortliche Person, statt sie stillschweigend zu übernehmen.',
        ],
      },
      {
        heading: 'Internes Wissen auffindbar machen',
        items: [
          'Bisher manuell: Antworten werden in Handbüchern, SharePoint-Ordnern und PDFs gesucht oder bei Kolleginnen und Kollegen erfragt.',
          'Beteiligte Systeme: Ihre freigegebenen Dokumente als Quelle und ein KI-Assistent, der nur auf diese Inhalte zugreift, bereitgestellt als Web-App oder in Microsoft Teams.',
          'Menschliche Freigabe: Der Assistent nennt die Quelle jeder Antwort. Verbindliche Auskünfte an Kunden prüft weiterhin Ihr Team.',
        ],
      },
      {
        heading: 'KI-Agenten: wenn ein Ablauf mehrere Schritte hat',
        paragraphs: [
          'Ein Chatbot beantwortet Fragen. Ein KI-Agent erledigt Arbeitsschritte: Er liest eine Anfrage, schlägt Daten in Ihren Systemen nach, bereitet einen Entwurf vor und legt ihn zur Freigabe vor. Dafür bekommt er Zugriff auf festgelegte Schnittstellen und klare Grenzen, was er lesen und was er ändern darf.',
          'Wir setzen Agenten so auf, dass sie zunächst nur vorbereiten und Ihr Team entscheidet. Erst wenn die Ergebnisse zuverlässig sind, übernimmt der Agent weitere Schritte. Den Unterschied zwischen beiden Ansätzen erklärt der Artikel [KI-Agent oder Chatbot?](/blog/ki-agent-oder-chatbot)',
        ],
      },
      {
        heading: 'Wie wir vorgehen',
        paragraphs: [
          'Am Anfang steht die Frage, welcher Arbeitsschritt wiederkehrend am meisten Zeit kostet und ob er regelbasiert genug ist. Danach entscheiden wir, ob ein klassischer Workflow, ein KI-Assistent oder eine Schnittstelle in Ihre vorhandene Software die passende Lösung ist. Warum dafür in der Regel kein Neubau nötig ist, beschreibt unser Artikel [KI & Automatisierung in bestehenden Systemen](/blog/ki-automatisierung-bestehende-systeme).',
          'Nicht jeder Prozess braucht KI. Häufig ist eine klassische Automatisierung zuverlässiger und günstiger. Datenschutz, nachvollziehbare Ergebnisse und menschliche Kontrolle bei wichtigen Entscheidungen planen wir von Anfang an mit ein.',
        ],
      },
    ],
    technologies: ['LLM-APIs', 'Power Automate', 'REST-APIs', 'Webhooks', 'Microsoft Azure'],
    faqs: [
      {
        question: 'Was ist der Unterschied zwischen Automatisierung und KI-Agenten?',
        answer:
          'Eine klassische Automatisierung folgt festen Regeln: Wenn A passiert, wird B ausgeführt. Ein KI-Agent kann Inhalte verstehen und innerhalb festgelegter Grenzen selbst entscheiden, welcher nächste Schritt sinnvoll ist. Für viele Abläufe ist eine Kombination aus beidem am besten.',
      },
      {
        question: 'Wo sollte ein Mensch die Entscheidung behalten?',
        answer:
          'Überall dort, wo ein Fehler Kunden, Geld oder rechtliche Pflichten betrifft: beim Versand von Antworten und Angeboten, bei Buchungen und bei verbindlichen Auskünften. Die Automatisierung bereitet vor, der Mensch gibt frei.',
      },
      {
        question: 'Müssen wir dafür unsere bestehenden Systeme ersetzen?',
        answer:
          'Nein. Automatisierung setzt in der Regel an vorhandenen Systemen an und verbindet sie über Schnittstellen. Ein Neubau ist nur dann sinnvoll, wenn die bestehende Lösung keine Anbindung zulässt.',
      },
      {
        question: 'Wie gehen Sie mit Datenschutz bei KI um?',
        answer:
          'Wir klären vor der Umsetzung, welche Daten verarbeitet werden, wo die Verarbeitung stattfindet und welche Anbieter geeignet sind. Personenbezogene Daten werden nur verarbeitet, wenn es dafür eine Grundlage gibt und es für die Aufgabe nötig ist.',
      },
    ],
    relatedIds: ['powerplatform', 'software', 'crm'],
  },

  operations: {
    seoTitle: 'Cloud-Betrieb, Wartung & Weiterentwicklung | Gentle Group Studios',
    metaDescription:
      'Cloud-Architektur, Deployment, Monitoring, Backups und Weiterentwicklung — damit Ihre Software oder Website nach dem Launch zuverlässig weiterläuft.',
    eyebrow: 'Leistung 04 — Betrieb',
    h1: 'Cloud-Betrieb, Wartung & Weiterentwicklung',
    lead:
      'Ein digitales Produkt ist nach dem Launch nicht fertig. Updates, Sicherheit, Backups und neue Anforderungen gehören zum Alltag. Wir begleiten Ihre Anwendung im Betrieb und entwickeln sie gemeinsam mit Ihnen weiter.',
    sections: [
      {
        heading: 'Was zum Betrieb gehört',
        items: [
          'Cloud-Architektur und Hosting, passend zu Last, Datenschutz und Budget',
          'Automatisierte Deployments und nachvollziehbare Versionen',
          'Monitoring, damit Fehler früh auffallen',
          'Sicherheitsupdates und Pflege von Abhängigkeiten',
          'Backups und ein Plan für den Ernstfall',
          'Kontinuierliche Weiterentwicklung auf Basis echter Nutzung',
        ],
      },
      {
        heading: 'Auch für bestehende Anwendungen',
        paragraphs: [
          'Wir übernehmen auch Software und Websites, die nicht von uns entwickelt wurden. Am Anfang steht eine Bestandsaufnahme von Code, Infrastruktur und offenen Risiken. Danach wissen Sie, welche Schritte dringend sind und was warten kann.',
        ],
      },
    ],
    technologies: ['Microsoft Azure', 'Vercel', 'CI/CD', 'Monitoring', 'Backups'],
    faqs: [
      {
        question: 'Übernehmen Sie auch Anwendungen anderer Entwickler?',
        answer:
          'Ja. Nach einer technischen Bestandsaufnahme entscheiden wir gemeinsam, ob die Anwendung weitergeführt, schrittweise modernisiert oder in Teilen neu aufgebaut werden sollte.',
      },
      {
        question: 'Welche Cloud-Anbieter nutzen Sie?',
        answer:
          'Wir arbeiten unter anderem mit Microsoft Azure und Vercel. Die Wahl hängt von Ihren Anforderungen an Datenschutz, Skalierung, bestehende Microsoft-Umgebungen und Kosten ab.',
      },
    ],
    relatedIds: ['software', 'webapp', 'web'],
  },

  mobile: {
    seoTitle: 'App-Entwicklung Wuppertal: Android & iOS | Gentle Group Studios',
    metaDescription:
      'App-Entwicklung aus Wuppertal: Apps für Android und iOS, verbunden mit Web-Anwendung und Backend – für Unternehmen in ganz NRW.',
    eyebrow: 'Leistung 05 — Mobile',
    h1: 'App-Entwicklung für Android & iOS aus Wuppertal',
    lead:
      'Eine App lohnt sich, wenn Menschen unterwegs arbeiten, regelmäßig auf Informationen zugreifen oder Funktionen des Smartphones brauchen. Wir entwickeln mobile Anwendungen, die mit Ihrer Web-Anwendung und Ihrem Backend eine gemeinsame Datenbasis teilen. Von Wuppertal aus arbeiten wir für Unternehmen in ganz NRW – remote und bei Bedarf vor Ort.',
    sections: [
      {
        heading: 'Wann eine App sinnvoll ist',
        items: [
          'Mitarbeitende im Außendienst, in der Logistik oder auf Baustellen brauchen mobilen Zugriff.',
          'Ihre Kunden nutzen Ihr Angebot regelmäßig und profitieren von schnellem Zugang.',
          'Inhalte sollen gleichzeitig auf Website, Android und iOS erscheinen.',
        ],
      },
      {
        heading: 'Was wir umsetzen',
        items: [
          'Android- und iOS-Apps mit Fokus auf den Nutzungskontext',
          'Backend-APIs, die Web und Mobile gemeinsam versorgen',
          'Administrationsportale, aus denen Inhalte auf alle Kanäle ausgespielt werden',
          'Betrieb und Weiterentwicklung nach dem Store-Release',
        ],
      },
      {
        heading: 'Web-App oder native App?',
        paragraphs: [
          'Nicht jede Anwendung braucht eine App aus dem Store. Häufig erfüllt eine gut gemachte Web-App denselben Zweck mit weniger Aufwand. Wir empfehlen eine native App dann, wenn der Nutzungskontext sie tatsächlich verlangt.',
        ],
      },
    ],
    technologies: ['Android', 'iOS', 'REST-APIs', 'Push-Benachrichtigungen'],
    faqs: [
      {
        question: 'Entwickeln Sie Apps für Android und iOS gleichzeitig?',
        answer:
          'Ja, wenn beide Plattformen für Ihre Nutzer relevant sind. Wir besprechen zu Projektbeginn, ob beide Plattformen von Anfang an nötig sind oder ob ein schrittweiser Start sinnvoller ist.',
      },
      {
        question: 'Kann die App mit unserer bestehenden Software verbunden werden?',
        answer:
          'Ja. Apps greifen in der Regel über eine Schnittstelle auf dieselben Daten zu wie Ihre Web-Anwendung oder Ihr bestehendes System.',
      },
    ],
    relatedIds: ['software', 'webapp', 'operations'],
  },

  webapp: {
    seoTitle: 'Web-App- & SaaS-Entwicklung mit Next.js | Gentle Group Studios',
    metaDescription:
      'Web-Apps und SaaS-Produkte mit Next.js und React entwickeln lassen: von der ersten Version über Mandantenfähigkeit bis zu Betrieb und Weiterentwicklung.',
    eyebrow: 'Schwerpunkt — Web-Apps & SaaS',
    h1: 'Web-App- & SaaS-Entwicklung mit Next.js',
    lead:
      'Ob internes Werkzeug, Kundenportal oder eigenes SaaS-Produkt: Wir entwickeln browserbasierte Anwendungen, die ohne Installation auf jedem Gerät funktionieren und mit Nutzerzahl und Funktionsumfang wachsen können. Von Wuppertal aus arbeiten wir für Unternehmen in ganz NRW – remote und bei Bedarf vor Ort.',
    sections: [
      {
        heading: 'Für wen wir Web-Apps entwickeln',
        items: [
          'Unternehmen, die einen internen Prozess als Anwendung für mehrere Teams abbilden möchten',
          'Gründerinnen und Gründer, die eine SaaS-Idee als erste marktfähige Version umsetzen wollen',
          'Anbieter, die ihren Kunden einen eigenen Zugang mit Daten, Status und Dokumenten bieten möchten',
        ],
      },
      {
        heading: 'Was eine SaaS-Anwendung braucht',
        items: [
          'Benutzerverwaltung, Rollen und sichere Anmeldung',
          'Mandantenfähigkeit, damit Kundendaten sauber getrennt bleiben',
          'Abrechnungs- und Abo-Logik, wenn das Produkt verkauft wird',
          'Schnittstellen für Integrationen mit anderen Werkzeugen',
          'Monitoring, Backups und ein belastbarer Release-Prozess',
        ],
      },
      {
        heading: 'Warum Next.js',
        paragraphs: [
          'Next.js verbindet React mit serverseitigem Rendering, schnellen Ladezeiten und einer klaren Projektstruktur. Öffentliche Seiten und die eigentliche Anwendung können in einem Projekt entstehen und sind von Beginn an suchmaschinenfreundlich.',
          'Wir starten bewusst mit einem klar abgegrenzten Funktionsumfang. So entsteht schnell eine nutzbare Version, aus deren Einsatz die nächsten Prioritäten folgen.',
        ],
      },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'REST-APIs', 'Relationale Datenbanken', 'Vercel', 'Microsoft Azure'],
    faqs: [
      {
        question: 'Was ist der Unterschied zwischen einer Web-App und einer Website?',
        answer:
          'Eine Website informiert vor allem. Eine Web-App ist ein Werkzeug: Nutzer melden sich an, bearbeiten Daten und erledigen Aufgaben. Beides kann auch in einem Projekt zusammen entstehen.',
      },
      {
        question: 'Können wir mit einer kleinen ersten Version starten?',
        answer:
          'Ja, und das empfehlen wir in den meisten Fällen. Eine erste Version mit den wichtigsten Funktionen zeigt früh, was Nutzer tatsächlich brauchen, und senkt das Risiko.',
      },
      {
        question: 'Wem gehört der Quellcode?',
        answer:
          'Die Rechte am Quellcode regeln wir im Projektvertrag. Unser Ziel ist, dass Sie Ihre Anwendung langfristig unabhängig weiterentwickeln können.',
      },
    ],
    relatedIds: ['software', 'crm', 'operations'],
  },

  crm: {
    seoTitle: 'Individuelles CRM-System entwickeln lassen | Gentle Group Studios',
    metaDescription:
      'CRM-Software entwickeln lassen, die Ihren Kundenprozess abbildet: Kontakte, Anfragen, Angebote und Aufgaben in einem System, angebunden an Ihre Tools.',
    eyebrow: 'Schwerpunkt — CRM',
    h1: 'Individuelles CRM-System entwickeln lassen',
    lead:
      'Standard-CRMs sind für viele Unternehmen ein guter Start. Wenn Ihr Kundenprozess aber eigene Schritte, Daten oder Rollen hat, entsteht schnell ein Flickenteppich aus Zusatzfeldern, Tabellen und Workarounds. Ein individuelles CRM bildet genau Ihren Ablauf ab.',
    sections: [
      {
        heading: 'Anzeichen, dass ein Standard-CRM nicht mehr reicht',
        items: [
          'Wichtige Kundeninformationen liegen weiterhin in Tabellen und Postfächern statt im CRM.',
          'Ihr Vertriebs- oder Auftragsprozess passt nur mit vielen Anpassungen in das System.',
          'Lizenzkosten steigen mit jedem Nutzer, obwohl viele nur wenige Funktionen brauchen.',
          'Das CRM ist nicht mit Ihrer Buchhaltung, Ihrer Website oder anderen Kernsystemen verbunden.',
        ],
      },
      {
        heading: 'Was ein individuelles CRM enthalten kann',
        items: [
          'Kontakt- und Unternehmensverwaltung mit den Feldern, die Sie wirklich brauchen',
          'Anfrage-, Angebots- und Auftragsstatus entlang Ihres Prozesses',
          'Aufgaben, Wiedervorlagen und Verantwortlichkeiten im Team',
          'Rollen und Rechte für Vertrieb, Projektleitung und Verwaltung',
          'Anbindung von Website-Formularen, E-Mail und weiteren Systemen',
          'Auswertungen und Dashboards für Pipeline und Auslastung',
        ],
      },
      {
        heading: 'Individuell oder anpassen?',
        paragraphs: [
          'Nicht jede Herausforderung erfordert eine Neuentwicklung. Manchmal reicht es, ein bestehendes CRM besser anzubinden oder mit der Microsoft Power Platform zu erweitern. Wir schauen uns Ihren Prozess an und empfehlen den Weg, der langfristig am wenigsten Reibung erzeugt.',
        ],
      },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'REST-APIs', 'Relationale Datenbanken'],
    faqs: [
      {
        question: 'Können Daten aus unserem bisherigen CRM übernommen werden?',
        answer:
          'In der Regel ja, über einen Export oder eine Schnittstelle des bisherigen Systems. Die Datenübernahme planen wir als eigenen Projektschritt, damit nichts verloren geht.',
      },
      {
        question: 'Ist ein individuelles CRM DSGVO-konform möglich?',
        answer:
          'Ja. Rollen und Rechte, Löschkonzepte und der Speicherort der Daten werden von Anfang an mitgeplant. Die datenschutzrechtliche Bewertung Ihres konkreten Einsatzes sollte zusätzlich mit Ihrer Datenschutzberatung abgestimmt werden.',
      },
    ],
    relatedIds: ['software', 'webapp', 'powerplatform', 'ai'],
  },

  booking: {
    seoTitle: 'Buchungssystem entwickeln lassen | Gentle Group Studios',
    metaDescription:
      'Individuelles Buchungssystem für Dienstleister: Online-Terminbuchung, Mitarbeiterkalender, Leistungen und Kundendaten zentral verwaltet.',
    eyebrow: 'Schwerpunkt — Buchungssysteme',
    h1: 'Buchungssystem entwickeln lassen',
    lead:
      'Ein Buchungssystem soll Ihren Kunden die Terminbuchung leicht machen und Ihrem Team die Planung abnehmen. Wir entwickeln Buchungslösungen, bei denen Online-Buchung und interne Verwaltung auf derselben Datenbasis arbeiten.',
    sections: [
      {
        heading: 'Typische Anforderungen von Dienstleistern',
        items: [
          'Kunden sollen Leistung, Mitarbeitende und Zeitfenster selbst online wählen können.',
          'Mitarbeitende brauchen einen eigenen Kalender mit ihren Terminen.',
          'Abwesenheiten, Pausen und Zeitblockierungen müssen zentral gepflegt werden.',
          'Kundendaten und Terminhistorie sollen an einem Ort liegen statt in mehreren Programmen.',
        ],
      },
      {
        heading: 'Was wir umsetzen',
        items: [
          'Öffentliche Online-Buchung mit Auswahl von Leistung, Person und Zeit',
          'Verwaltungsbereich für Termine, Leistungen, Mitarbeitende und Kunden',
          'Rollenbasierter Zugriff, zum Beispiel Mitarbeitende nur auf eigene Termine',
          'Zeitblockierungen und Verfügbarkeiten',
          'Anbindung an Ihre Website und, wenn gewünscht, an Preisrechner oder weitere Systeme',
        ],
      },
      {
        heading: 'Individuell entwickelt oder als Produkt',
        paragraphs: [
          'Für Skinbloom Aesthetics haben wir ein individuelles Buchungssystem entwickelt, das Online-Terminbuchung und interne Studioverwaltung verbindet. Für lokale Dienstleistungsbetriebe mit typischen Anforderungen entwickeln wir außerdem GentleBook als eigenes Produkt der GentleSuite.',
        ],
      },
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Relationale Datenbanken'],
    faqs: [
      {
        question: 'Lohnt sich ein individuelles Buchungssystem gegenüber einem Standard-Tool?',
        answer:
          'Ein Standard-Tool ist oft der schnellste Einstieg. Individuell wird es interessant, wenn Ihre Buchungslogik besonders ist, mehrere Standorte oder Rollen abgebildet werden müssen oder die Buchung eng mit weiteren Abläufen wie Preisberechnung oder Kundenverwaltung verbunden sein soll.',
      },
      {
        question: 'Kann das Buchungssystem in unsere bestehende Website eingebunden werden?',
        answer:
          'Ja. Die Buchung kann als eigener Bereich, als Subdomain oder direkt in Ihre bestehende Website integriert werden.',
      },
    ],
    relatedIds: ['software', 'web', 'crm'],
  },

  powerplatform: {
    seoTitle: 'Microsoft Power Platform Beratung NRW | Gentle Group Studios',
    metaDescription:
      'Power Apps und Power Automate für Unternehmen mit Microsoft 365: Beratung, Umsetzung und ehrliche Einschätzung, wann Individualentwicklung passt.',
    eyebrow: 'Schwerpunkt — Power Platform',
    h1: 'Microsoft Power Platform: Beratung & Umsetzung',
    lead:
      'Wenn Ihr Unternehmen bereits mit Microsoft 365 arbeitet, lassen sich viele Abläufe mit Power Apps und Power Automate schnell digitalisieren. Wir helfen bei Auswahl, Aufbau und sauberer Umsetzung — und sagen offen, wann eine individuelle Lösung langfristig besser ist. Von Wuppertal aus arbeiten wir für Unternehmen in ganz NRW – remote und bei Bedarf vor Ort.',
    sections: [
      {
        heading: 'Wofür sich die Power Platform eignet',
        items: [
          'Formulare und einfache Fachanwendungen für interne Teams',
          'Genehmigungs- und Freigabeprozesse',
          'Automatisierte Abläufe zwischen Outlook, Teams, SharePoint und weiteren Diensten',
          'Schnelle Prototypen, um einen neuen Prozess zu testen',
        ],
      },
      {
        heading: 'Wann Individualentwicklung besser passt',
        items: [
          'Die Anwendung soll von Kunden oder Partnern außerhalb Ihrer Organisation genutzt werden.',
          'Komplexe Logik, viele Datensätze oder hohe Anforderungen an Performance stoßen an Plattformgrenzen.',
          'Lizenzkosten pro Nutzer werden bei wachsender Nutzerzahl zum entscheidenden Faktor.',
          'Sie möchten nicht dauerhaft an eine Plattform gebunden sein.',
        ],
      },
      {
        heading: 'Unser Vorgehen',
        paragraphs: [
          'Wir analysieren den Prozess, bevor wir ein Werkzeug wählen. Häufig ist eine Kombination sinnvoll: Power Automate für Abläufe innerhalb von Microsoft 365, eine individuelle Anwendung für den Teil, der nach außen sichtbar ist oder besondere Logik braucht.',
        ],
      },
    ],
    technologies: ['Power Apps', 'Power Automate', 'SharePoint', 'Microsoft Teams', 'Microsoft Azure'],
    faqs: [
      {
        question: 'Power Platform oder Individualentwicklung — was ist günstiger?',
        answer:
          'Für interne, überschaubare Anwendungen ist die Power Platform oft schneller umgesetzt. Bei vielen Nutzern, externen Zugriffen oder komplexer Logik kann Individualentwicklung über die Zeit wirtschaftlicher sein. Wir rechnen das für Ihren konkreten Fall durch.',
      },
      {
        question: 'Können bestehende Power-Apps übernommen oder verbessert werden?',
        answer:
          'Ja. Wir sehen uns bestehende Apps und Flows an, beheben Schwachstellen und dokumentieren die Lösung, damit sie wartbar bleibt.',
      },
    ],
    relatedIds: ['ai', 'software', 'crm'],
  },
}
