import type { FaqItem } from './faqContent'

export interface IndustryPage {
  slug: string
  /** Short name used in breadcrumbs and navigation. */
  name: string
  /** Descriptive anchor text for links from other pages. */
  linkText: string
  /** One-sentence summary for overview pages. */
  teaser: string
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
  /** Closing call to action, specific to the industry. */
  ctaHeading: string
  ctaText: string
  /** Further internal links in the services column, e.g. to GentleSuite products. */
  extraLinks?: { text: string; to: string }[]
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
    teaser:
      'Website, Online-Terminbuchung und Preisrechner für Kosmetik-, Beauty- und Ästhetikstudios – mit Praxisbeispielen von Skinbloom Aesthetics.',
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
    ctaHeading: 'Website, Online-Buchung oder Preisrechner für Ihr Studio?',
    ctaText:
      'Im kostenlosen Erstgespräch klären wir, was Ihr Studio wirklich braucht: eine neue Website, eine Online-Buchung, einen Preisrechner oder eine Kombination daraus – und in welcher Reihenfolge sich die Umsetzung lohnt.',
    extraLinks: [{ text: 'GentleSuite: GentleBook & GentleCalc', to: '/gentlesuite' }],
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
  {
    slug: 'logistik-transport',
    name: 'Logistik & Transport',
    linkText: 'Software für Logistik & Transport',
    teaser:
      'Logistiksoftware mit Web-Anwendung, Schnittstelle und mobiler App – mit Praxisbeispielen von Emma Solution und Teretnjaci.',
    seoTitle: 'Logistiksoftware entwickeln lassen | Gentle Group Studios',
    metaDescription:
      'Logistiksoftware aus Wuppertal: Fracht- und Fahrzeugverwaltung, Tracking, Web-App und Android-App in einem System – Praxisbeispiel Emma Solution.',
    eyebrow: 'Branche — Logistik & Transport',
    h1: 'Logistiksoftware für Transport- und Logistikunternehmen',
    lead:
      'In Transport und Logistik hängen viele Abläufe zusammen: Aufträge, Fahrzeuge, Fahrer und der aktuelle Stand einer Sendung. Stecken diese Informationen in getrennten Programmen, Tabellen und Telefonaten, fehlt der Überblick. Wir entwickeln Logistiksoftware, die Verwaltung, operative Abläufe und Tracking in einem System verbindet – mit einer Web-Anwendung für das Büro und einer mobilen App für unterwegs. Entwickelt in Wuppertal.',
    casesHeading: 'Logistiksoftware in der Praxis',
    casesIntro:
      'Zwei Projekte aus dem Logistikumfeld zeigen, wie Web-Anwendung, Schnittstelle und mobile Apps auf eine gemeinsame Datenbasis zugreifen.',
    cases: [
      {
        projectSlug: 'emma-solution',
        heading: 'Logistik-Management-Plattform mit Web-App, API und Android-App',
        paragraphs: [
          'Bei Emma Solution liefen Fracht- und Fahrzeugverwaltung, operative Abläufe und Tracking in getrennten Systemen ohne durchgängigen Informationsfluss. Wir haben eine [Logistik-Management-Plattform für Emma Solution](/projekte/emma-solution) entwickelt, die diese Bereiche in einem gemeinsamen System verbindet, einschließlich Echtzeit-Tracking.',
          'Neben der Web-Anwendung entstanden eine Backend-API und eine Android-App. Relevante Informationen werden zentral verwaltet und lassen sich unterwegs über die mobile Anwendung abrufen.',
        ],
      },
      {
        projectSlug: 'teretnjaci',
        heading: 'Branchenplattform für Trucks und Logistik auf Web, Android und iOS',
        paragraphs: [
          'Für Teretnjaci haben wir eine [Nachrichtenplattform rund um Trucks und Logistik](/projekte/teretnjaci) entwickelt. Redaktionelle Inhalte werden in einem zentralen Administrationsportal gepflegt und anschließend über die Website sowie über Android- und iOS-Apps veröffentlicht.',
          'Inhalte werden so nur einmal gepflegt und erscheinen auf allen Plattformen einheitlich, statt für jeden Kanal getrennt bearbeitet zu werden.',
        ],
      },
    ],
    challenges: [
      {
        heading: 'Aufträge und Fahrzeuge liegen in getrennten Systemen',
        text: 'Eine zentrale Plattform führt Fracht-, Fahrzeug- und Auftragsdaten zusammen. Verwaltung und operative Abläufe arbeiten mit denselben, aktuellen Informationen statt mit Kopien in Tabellen.',
      },
      {
        heading: 'Der Stand unterwegs ist unklar',
        text: 'Tracking und eine mobile Anwendung machen sichtbar, wo Fahrzeuge und Sendungen gerade sind, ohne dass Informationen telefonisch nachgefragt werden müssen.',
      },
      {
        heading: 'Büro und Fahrer arbeiten mit unterschiedlichen Werkzeugen',
        text: 'Eine mobile App greift über eine Schnittstelle auf dieselbe Datenbasis zu wie die Web-Anwendung im Büro. Informationen werden einmal erfasst und stehen überall zur Verfügung. Ob eine eigene App nötig ist oder eine mobile Web-Anwendung reicht, klärt unser Artikel [Web-App oder native App?](/blog/web-app-oder-native-app)',
      },
      {
        heading: 'Bestehende Systeme sollen weiterlaufen',
        text: 'Über Schnittstellen binden wir vorhandene Systeme an, etwa Buchhaltung oder ERP, statt alles auf einmal zu ersetzen. Welche Daten ausgetauscht werden, klären wir in der Analyse.',
      },
    ],
    ctaHeading: 'Logistiksoftware für Ihr Unternehmen planen?',
    ctaText:
      'Im kostenlosen Erstgespräch klären wir, welcher Ablauf heute die meiste Abstimmung kostet und ob eine Web-Anwendung, eine mobile App oder eine Anbindung an Ihre bestehenden Systeme der richtige erste Schritt ist.',
    serviceIds: ['software', 'mobile', 'webapp'],
    projectSlugs: ['emma-solution', 'teretnjaci'],
    postSlugs: ['logistiksoftware-web-api-mobile', 'content-plattform-web-und-mobile'],
    faqs: [
      {
        question: 'Brauchen unsere Fahrer eine eigene App?',
        answer:
          'Nicht immer. Wenn Fahrer nur Informationen abrufen, reicht oft eine mobil optimierte Web-Anwendung. Eine eigene App lohnt sich, wenn Funktionen des Smartphones wie der Standort gebraucht werden oder unterwegs regelmäßig mit aktuellen Daten gearbeitet wird.',
      },
      {
        question: 'Kann die Software an unsere bestehenden Systeme angebunden werden?',
        answer:
          'Ja, sofern die Systeme eine Schnittstelle oder einen Datenexport anbieten. In der Analyse klären wir, welche Daten ausgetauscht werden müssen und wie die Anbindung zuverlässig gelingt.',
      },
      {
        question: 'Wie beginnt ein Logistik-Softwareprojekt?',
        answer:
          'Mit einem kostenlosen Erstgespräch und einer Analyse Ihrer Abläufe. Danach entwickeln wir in Etappen und starten mit dem Ablauf, der heute den meisten manuellen Aufwand verursacht. Sie sehen regelmäßig funktionierende Zwischenstände.',
      },
      {
        question: 'Arbeiten Sie nur für Logistikunternehmen aus Wuppertal?',
        answer:
          'Nein. Unser Sitz ist in Wuppertal, wir arbeiten für Unternehmen in ganz NRW und setzen Softwareprojekte auch deutschlandweit um – remote und bei Bedarf vor Ort.',
      },
    ],
  },
  {
    slug: 'catering-gemeinschaftsverpflegung',
    name: 'Catering & Gemeinschaftsverpflegung',
    linkText: 'Catering-Software entwickeln lassen',
    teaser:
      'Catering-Software, die Speiseplanung, Bestellungen, Produktion, Einkauf und Auslieferung verbindet – mit dem Praxisbeispiel Daily Gourmet.',
    seoTitle: 'Catering-Software entwickeln lassen | Gentle Group Studios',
    metaDescription:
      'Catering-Software aus Wuppertal: Speisepläne, Portionsbestellungen, Zutatenbedarf und Lieferrouten in einem System – Praxisbeispiel Daily Gourmet.',
    eyebrow: 'Branche — Catering & Gemeinschaftsverpflegung',
    h1: 'Catering-Software für Caterer und Gemeinschaftsverpflegung',
    lead:
      'Im Catering hängt jeder Schritt am vorherigen: Der Speiseplan bestimmt die Bestellungen, die Bestellungen bestimmen Produktion und Einkauf, und am Ende muss alles pünktlich bei den Einrichtungen ankommen. Laufen diese Schritte in Tabellen, E-Mails und getrennten Programmen, wird jede Woche neu abgeglichen. Wir entwickeln Catering-Software, die den gesamten Ablauf in einem System verbindet. Entwickelt in Wuppertal.',
    casesHeading: 'Catering-Software in der Praxis: Daily Gourmet',
    casesIntro:
      'Für Daily Gourmet haben wir eine Plattform entwickelt, die den Catering-Prozess vom Speiseplan bis zur Auslieferung abbildet.',
    cases: [
      {
        projectSlug: 'daily-gourmet',
        heading: 'Vom wöchentlichen Speiseplan bis zur Lieferroute',
        paragraphs: [
          'Bei Daily Gourmet liefen Speiseplanung, Bestellungen, Produktion, Einkauf und Auslieferung als getrennte, nicht miteinander verbundene Abläufe. Wir haben eine [individuelle Catering-Software für Daily Gourmet](/projekte/daily-gourmet) entwickelt, die diese Schritte in einem zentralen System zusammenführt.',
          'Wöchentliche Speisepläne werden im System veröffentlicht, und die belieferten Einrichtungen bestellen darauf ihre Portionen. Aus den Bestellungen berechnet die Software den Zutatenbedarf für Produktion und Einkauf und unterstützt die Planung der Lieferrouten.',
          'Statt mehrerer getrennter Werkzeuge gibt es einen durchgängigen digitalen Prozess mit einer gemeinsamen Datenbasis.',
        ],
      },
    ],
    challenges: [
      {
        heading: 'Bestellungen kommen über viele Kanäle',
        text: 'Wenn Einrichtungen per E-Mail, Telefon oder Formular bestellen, müssen Portionen von Hand zusammengetragen werden. Bestellen sie direkt auf den veröffentlichten Speiseplan, liegen alle Bestellungen vollständig und im selben Format vor.',
      },
      {
        heading: 'Der Zutatenbedarf wird jede Woche neu gerechnet',
        text: 'Aus Speiseplan und bestellten Portionen lässt sich der Zutatenbedarf automatisch ermitteln. Produktion und Einkauf arbeiten mit denselben Zahlen, statt Mengen aus mehreren Listen abzuleiten.',
      },
      {
        heading: 'Die Auslieferung wird getrennt geplant',
        text: 'Wenn Lieferrouten auf denselben Bestelldaten aufbauen, muss niemand Adressen und Mengen in ein weiteres Werkzeug übertragen. Änderungen an Bestellungen kommen so auch in der Tourenplanung an.',
      },
      {
        heading: 'Standardsoftware passt nicht zum eigenen Ablauf',
        text: 'Jeder Caterer arbeitet etwas anders: mit eigenen Bestellfristen, Menülinien oder Lieferzeiten. Wann sich eine Eigenentwicklung gegenüber fertiger Software lohnt, beschreibt unser Artikel [Individuelle Software vs. Standardsoftware](/blog/individuelle-software-vs-standardsoftware).',
      },
    ],
    ctaHeading: 'Catering-Software für Ihren Betrieb planen?',
    ctaText:
      'Im kostenlosen Erstgespräch klären wir, welcher Schritt zwischen Speiseplan und Auslieferung heute den meisten Abstimmungsaufwand verursacht und womit eine Umsetzung sinnvoll beginnt.',
    serviceIds: ['software', 'webapp', 'operations'],
    projectSlugs: ['daily-gourmet'],
    postSlugs: ['individuelle-software-vs-standardsoftware', 'was-kostet-individuelle-software'],
    faqs: [
      {
        question: 'Für welche Betriebe eignet sich eine individuelle Catering-Software?',
        answer:
          'Für Caterer und Anbieter von Gemeinschaftsverpflegung, die regelmäßig Einrichtungen beliefern und Speiseplanung, Bestellungen, Produktion und Auslieferung aufeinander abstimmen müssen. Je mehr Einrichtungen und Menülinien es gibt, desto größer ist der Nutzen eines verbundenen Systems.',
      },
      {
        question: 'Können unsere Kunden ihre Bestellungen selbst online aufgeben?',
        answer:
          'Ja. Belieferte Einrichtungen können auf den veröffentlichten Speiseplan ihre Portionen bestellen. Die Bestellungen stehen danach direkt für Produktion, Einkauf und Auslieferung zur Verfügung.',
      },
      {
        question: 'Muss alles auf einmal umgestellt werden?',
        answer:
          'Nein. Wir starten mit dem Ablauf, der heute den meisten manuellen Aufwand verursacht, zum Beispiel der Bestellannahme, und erweitern das System danach in Etappen. Vorhandene Werkzeuge können über Schnittstellen angebunden bleiben.',
      },
      {
        question: 'Arbeiten Sie nur für Caterer aus Wuppertal?',
        answer:
          'Nein. Unser Sitz ist in Wuppertal, wir arbeiten für Unternehmen in ganz NRW und setzen Softwareprojekte auch deutschlandweit um – remote und bei Bedarf vor Ort.',
      },
    ],
  },
]

export function findIndustry(slug: string): IndustryPage | undefined {
  return industries.find((industry) => industry.slug === slug)
}
