import type { FaqItem } from './faqContent'

/**
 * Local landing pages below /leistungsgebiet.
 *
 * Rules (see SEO_AUDIT_GENTLEGROUP.md, decision of 2026-12-15):
 * - Gentle Group Studios has one office: Wuppertal. No page claims an office, address or phone number elsewhere.
 * - Every page needs its own regional context, focus topics and FAQs. Pages that only swap the city name
 *   count as doorway pages for Google and must not be added.
 * - Projects are linked as examples of our work, never as clients from that city unless confirmed.
 */
export interface LocationPage {
  slug: string
  name: string
  kind: 'Stadt' | 'Region'
  seoTitle: string
  metaDescription: string
  h1: string
  lead: string
  /** Distance and how collaboration works from Wuppertal. Facts only. */
  proximity: string
  contextHeading: string
  /** May contain inline links as `[Linktext](/pfad)`. */
  context: string[]
  focusHeading: string
  /** Typical projects for companies there; text may contain inline links. */
  focus: { heading: string; text: string }[]
  serviceIds: string[]
  /** Published case studies used as examples of our work. */
  projectSlugs: string[]
  postSlugs: string[]
  faqs: FaqItem[]
  /** Slugs of other location pages to link as neighbours. */
  nearby: string[]
}

export const locations: LocationPage[] = [
  {
    slug: 'duesseldorf',
    name: 'Düsseldorf',
    kind: 'Stadt',
    seoTitle: 'Softwareentwicklung & Webdesign Düsseldorf | Gentle Group Studios',
    metaDescription:
      'Individuelle Software, Web-Apps, Websites und KI-Automatisierung für Unternehmen in Düsseldorf – von Gentle Group Studios aus dem nahen Wuppertal.',
    h1: 'Softwareentwicklung und Webdesign für Unternehmen in Düsseldorf',
    lead:
      'Gentle Group Studios entwickelt individuelle Software, Web-Apps, Websites und KI-Automatisierungen für Unternehmen in Düsseldorf. Unser Sitz ist im nahen Wuppertal: Abstimmungen laufen per Video, und wenn es dem Projekt hilft, kommen wir für Workshops zu Ihnen nach Düsseldorf.',
    proximity:
      'Wuppertal und Düsseldorf liegen rund 30 Kilometer auseinander und sind per S-Bahn und Regionalexpress direkt verbunden. Termine vor Ort in Düsseldorf sind nach Absprache gut möglich; die laufende Zusammenarbeit organisieren wir überwiegend remote.',
    contextHeading: 'Digitale Anforderungen in der Landeshauptstadt.',
    context: [
      'Düsseldorf ist stark von Dienstleistung geprägt: Beratung, Werbung und Kommunikation, Mode, Handel, Messewirtschaft und Unternehmenszentralen. Viele Betriebe arbeiten mit Kunden, Partnern und Teams an mehreren Standorten zusammen – und genau dort entstehen Reibungsverluste, wenn Informationen in E-Mails, Tabellen und getrennten Werkzeugen liegen.',
      'Für solche Unternehmen entwickeln wir Software, die Abläufe bündelt: [Kundenportale](/blog/kundenportal-entwickeln-lassen), in denen Kunden selbst Status und Dokumente einsehen, interne Werkzeuge mit Rollen und Rechten und Websites, die den Anspruch einer Marke auch technisch einlösen.',
    ],
    focusHeading: 'Typische Vorhaben für Düsseldorfer Unternehmen.',
    focus: [
      {
        heading: 'Kundenportale und Self-Service',
        text: 'Kunden sehen Projektstände, Dokumente oder Bestellungen selbst ein, statt per E-Mail nachzufragen. Das entlastet Ihr Team und macht Ihre Leistung transparent.',
      },
      {
        heading: 'Websites mit Markenanspruch',
        text: 'Für Dienstleister ist die Website oft der erste Eindruck. Wir verbinden hochwertiges [Webdesign](/leistungen/webdesign-webentwicklung) mit schnellen Ladezeiten, Barrierefreiheit und einer klaren Führung zur Anfrage.',
      },
      {
        heading: 'CRM statt verteilter Kundendaten',
        text: 'Wenn Kontakte, Angebote und Notizen auf mehrere Werkzeuge verteilt sind, bündelt ein [individuelles CRM](/leistungen/crm-entwicklung) Ihren Vertrieb so, wie Ihr Team tatsächlich arbeitet.',
      },
      {
        heading: 'KI-Automatisierung im Büroalltag',
        text: 'Anfragen sortieren, Dokumente auslesen, Antworten vorbereiten: Wir integrieren KI dort, wo sie wiederkehrende Arbeit spürbar verringert, und binden sie an Ihre bestehenden Systeme an.',
      },
    ],
    serviceIds: ['web', 'software', 'crm', 'ai'],
    projectSlugs: ['skinbloom-buchungssystem', 'emma-solution'],
    postSlugs: ['kundenportal-entwickeln-lassen', 'webagentur-oder-softwareagentur', 'ki-agent-oder-chatbot'],
    faqs: [
      {
        question: 'Hat Gentle Group Studios ein Büro in Düsseldorf?',
        answer:
          'Nein. Unser Sitz ist in Wuppertal, rund 30 Kilometer von Düsseldorf entfernt. Wir arbeiten mit Unternehmen aus Düsseldorf remote und kommen für Workshops oder wichtige Abstimmungen nach Absprache zu Ihnen.',
      },
      {
        question: 'Welche Projekte setzt Gentle Group Studios für Düsseldorfer Unternehmen um?',
        answer:
          'Individuelle Software und Web-Apps, Kundenportale, CRM- und Buchungssysteme, Websites sowie KI-Automatisierungen. Welche Lösung passt, klären wir im kostenlosen Erstgespräch anhand Ihres konkreten Ablaufs.',
      },
      {
        question: 'Ist eine Agentur aus Wuppertal für ein Düsseldorfer Unternehmen ein Nachteil?',
        answer:
          'In der Praxis kaum. Der größte Teil der Zusammenarbeit läuft über Video, gemeinsame Zwischenstände und kurze Abstimmungen. Für Analyse-Workshops vor Ort ist der Weg zwischen Wuppertal und Düsseldorf kurz.',
      },
    ],
    nearby: ['solingen', 'koeln', 'essen'],
  },
  {
    slug: 'koeln',
    name: 'Köln',
    kind: 'Stadt',
    seoTitle: 'Softwareagentur für Köln: Software & Web-Apps | Gentle Group Studios',
    metaDescription:
      'Web-Apps, SaaS, Content-Plattformen und individuelle Software für Unternehmen in Köln. Gentle Group Studios aus Wuppertal: remote und vor Ort.',
    h1: 'Web-Apps und individuelle Software für Unternehmen in Köln',
    lead:
      'Gentle Group Studios entwickelt Web-Apps, SaaS-Produkte, Content-Plattformen und individuelle Software für Unternehmen in Köln. Wir sitzen in Wuppertal, arbeiten mit Kölner Teams überwiegend remote und kommen für Workshops nach Absprache vor Ort.',
    proximity:
      'Zwischen Wuppertal und Köln liegen rund 50 Kilometer; beide Städte sind per Regionalexpress direkt verbunden. Die laufende Abstimmung erfolgt meist per Video, Workshops in Köln planen wir projektbezogen.',
    contextHeading: 'Medien, Handel und digitale Produkte.',
    context: [
      'Köln ist die größte Stadt Nordrhein-Westfalens und ein wichtiger Standort für Medien, Versicherungen, Handel und Messen. Dazu kommt eine lebendige Szene aus Agenturen und Start-ups, die eigene digitale Produkte entwickeln.',
      'Viele Vorhaben, die uns aus diesem Umfeld erreichen, drehen sich um Inhalte und Plattformen: Redaktionen, die Inhalte einmal pflegen und auf Website und App ausspielen wollen, oder Gründerteams, die eine erste Version ihres [SaaS-Produkts](/leistungen/web-app-saas-entwicklung) brauchen, die später wachsen kann.',
    ],
    focusHeading: 'Typische Vorhaben für Kölner Unternehmen.',
    focus: [
      {
        heading: 'Content-Plattformen für Web und App',
        text: 'Inhalte werden in einem Administrationsportal gepflegt und auf Website und mobiler App ausgespielt. Wie das in der Praxis aussieht, zeigt die [Content-Plattform für Teretnjaci](/projekte/teretnjaci).',
      },
      {
        heading: 'SaaS-Produkte und MVPs',
        text: 'Wir entwickeln eine erste nutzbare Version Ihres Produkts mit sauberer Architektur, damit Sie früh mit echten Nutzern lernen, ohne später neu bauen zu müssen.',
      },
      {
        heading: 'Schnittstellen zwischen bestehenden Systemen',
        text: 'Shop, Warenwirtschaft, CRM und Marketing-Werkzeuge sollen Daten austauschen, statt dass sie kopiert werden. Dafür entwickeln wir [Schnittstellen und APIs](/blog/schnittstellen-api-entwicklung).',
      },
    ],
    serviceIds: ['webapp', 'software', 'mobile', 'web'],
    projectSlugs: ['teretnjaci', 'emma-solution'],
    postSlugs: ['content-plattform-web-und-mobile', 'web-app-oder-native-app', 'schnittstellen-api-entwicklung'],
    faqs: [
      {
        question: 'Arbeitet Gentle Group Studios auch für Unternehmen in Köln?',
        answer:
          'Ja. Unser Sitz ist in Wuppertal; mit Unternehmen in Köln arbeiten wir überwiegend remote zusammen und kommen für Workshops nach Absprache vor Ort. Ein Büro in Köln haben wir nicht.',
      },
      {
        question: 'Entwickelt Gentle Group Studios auch SaaS-Produkte für Start-ups?',
        answer:
          'Ja. Wir entwickeln Web-Apps und SaaS-Produkte von der ersten Version bis zum laufenden Betrieb. Wichtig ist uns dabei eine Architektur, die mit Ihrem Produkt wachsen kann.',
      },
      {
        question: 'Können Inhalte gleichzeitig auf Website und App erscheinen?',
        answer:
          'Ja. Inhalte werden zentral in einem Administrationsportal gepflegt und über eine Schnittstelle an Website und App ausgeliefert. So muss niemand dieselben Inhalte doppelt pflegen.',
      },
    ],
    nearby: ['duesseldorf', 'solingen', 'remscheid'],
  },
  {
    slug: 'essen',
    name: 'Essen',
    kind: 'Stadt',
    seoTitle: 'Individuelle Software & Webdesign in Essen | Gentle Group Studios',
    metaDescription:
      'Individuelle Software, Schnittstellen, Power-Platform-Lösungen und Websites für Unternehmen in Essen – von Gentle Group Studios aus Wuppertal.',
    h1: 'Individuelle Software und Webentwicklung für Unternehmen in Essen',
    lead:
      'Gentle Group Studios entwickelt individuelle Software, Schnittstellen, interne Werkzeuge und Websites für Unternehmen in Essen. Unser Sitz ist in Wuppertal, südlich des Ruhrgebiets; mit Essener Unternehmen arbeiten wir remote und nach Absprache vor Ort.',
    proximity:
      'Essen liegt rund 35 Kilometer nördlich von Wuppertal und ist per S-Bahn direkt erreichbar. Analyse-Workshops vor Ort vereinbaren wir projektbezogen, die laufende Abstimmung erfolgt meist per Video.',
    contextHeading: 'Konzerne, Zulieferer und Mittelstand.',
    context: [
      'Essen ist Sitz großer Unternehmen aus Energiewirtschaft und Handel und ein Zentrum der Gesundheitswirtschaft im Ruhrgebiet. Um diese Unternehmen herum arbeiten zahlreiche mittelständische Zulieferer und Dienstleister, die mit den Systemen und Anforderungen ihrer Auftraggeber Schritt halten müssen.',
      'Daraus entstehen typische Aufgaben: Daten müssen zwischen eigenen und fremden Systemen fließen, Abläufe, die über Jahre in Tabellen gewachsen sind, brauchen eine verlässliche Grundlage, und viele Unternehmen arbeiten bereits mit Microsoft 365 und wollen darauf aufbauen.',
    ],
    focusHeading: 'Typische Vorhaben für Essener Unternehmen.',
    focus: [
      {
        heading: 'Excel-Prozesse in eine Webanwendung überführen',
        text: 'Wenn mehrere Personen in denselben Tabellen arbeiten, löst eine Webanwendung mit Rollen und geprüften Eingaben den Ablauf Schritt für Schritt ab. Mehr dazu: [Excel durch individuelle Software ersetzen](/blog/excel-durch-individuelle-software-ersetzen).',
      },
      {
        heading: 'Schnittstellen zu Auftraggebern und ERP',
        text: 'Wir verbinden Ihre Systeme mit Warenwirtschaft, Portalen oder Datenformaten Ihrer Auftraggeber, damit Daten nicht mehr von Hand übertragen werden.',
      },
      {
        heading: 'Lösungen auf Basis von Microsoft 365',
        text: 'Für interne Formulare, Freigaben und einfache Apps nutzen wir die [Microsoft Power Platform](/leistungen/microsoft-power-platform), wenn sie Ihren Ablauf schneller und günstiger abbildet als eine Eigenentwicklung.',
      },
    ],
    serviceIds: ['software', 'powerplatform', 'web', 'operations'],
    projectSlugs: ['daily-gourmet', 'emma-solution'],
    postSlugs: ['excel-durch-individuelle-software-ersetzen', 'schnittstellen-api-entwicklung', 'individuelle-software-vs-standardsoftware'],
    faqs: [
      {
        question: 'Hat Gentle Group Studios einen Standort in Essen?',
        answer:
          'Nein. Unser einziger Standort ist Wuppertal, rund 35 Kilometer von Essen entfernt. Wir betreuen Unternehmen in Essen remote und kommen für Workshops nach Absprache vor Ort.',
      },
      {
        question: 'Lohnt sich die Power Platform oder eine individuelle Software?',
        answer:
          'Die Power Platform passt gut, wenn Ihr Unternehmen mit Microsoft 365 arbeitet und es um interne Formulare, Freigaben oder einfache Apps geht. Individuelle Software lohnt sich, wenn Kunden oder Partner mitarbeiten, viele Rollen zusammenspielen oder der Ablauf Ihr Geschäft ausmacht.',
      },
      {
        question: 'Können Sie Daten aus unseren bestehenden Systemen übernehmen?',
        answer:
          'Ja. Bestehende Tabellen und Datenbestände werden bereinigt und übernommen. Laufende Systeme binden wir über Schnittstellen an, sofern diese einen Datenaustausch erlauben.',
      },
    ],
    nearby: ['ruhrgebiet', 'dortmund', 'duesseldorf'],
  },
  {
    slug: 'dortmund',
    name: 'Dortmund',
    kind: 'Stadt',
    seoTitle: 'Softwareentwicklung Dortmund: Logistik & Web | Gentle Group Studios',
    metaDescription:
      'Logistiksoftware, Web-Apps, mobile Apps und Schnittstellen für Unternehmen in Dortmund – entwickelt von Gentle Group Studios aus Wuppertal.',
    h1: 'Softwareentwicklung für Logistik und Mittelstand in Dortmund',
    lead:
      'Gentle Group Studios entwickelt Web-Apps, mobile Anwendungen und Schnittstellen für Unternehmen in Dortmund – mit Erfahrung in Logistiksoftware. Unser Sitz ist in Wuppertal; die Zusammenarbeit läuft remote und nach Absprache vor Ort.',
    proximity:
      'Dortmund liegt rund 50 Kilometer nordöstlich von Wuppertal und ist per Regionalexpress direkt verbunden. Für Analyse-Termine, etwa um Abläufe im Lager oder in der Disposition zu verstehen, kommen wir projektbezogen zu Ihnen.',
    contextHeading: 'Ein Standort für Logistik und Technologie.',
    context: [
      'Dortmund hat sich zu einem bedeutenden Logistik- und Technologiestandort entwickelt, mit Hochschulen, Forschungseinrichtungen zur Logistik und vielen Unternehmen aus Transport, Lager und Handel. Dazu kommt ein breiter Mittelstand, der seine Abläufe digitalisieren will.',
      'Logistik ist eines der Felder, in denen wir eigene Projekterfahrung haben: Für Emma Solution haben wir eine [Logistik-Management-Plattform mit Web-Anwendung und Android-App](/projekte/emma-solution) entwickelt, die Fracht- und Fahrzeugverwaltung, operative Abläufe und Tracking auf einer gemeinsamen Datenbasis zusammenführt.',
    ],
    focusHeading: 'Typische Vorhaben für Dortmunder Unternehmen.',
    focus: [
      {
        heading: 'Logistik- und Dispositionssoftware',
        text: 'Aufträge, Fahrzeuge, Touren und Status an einer Stelle statt in getrennten Programmen. Wie wir solche Systeme aufbauen, beschreibt der Artikel [Logistiksoftware mit Web, API und mobiler Anwendung](/blog/logistiksoftware-web-api-mobile).',
      },
      {
        heading: 'Mobile Apps für Fahrer und Außendienst',
        text: 'Mitarbeitende unterwegs erfassen Status, Fotos oder Unterschriften direkt in einer [App](/leistungen/app-entwicklung), die mit dem System im Büro synchronisiert.',
      },
      {
        heading: 'Schnittstellen zu Kunden und Partnern',
        text: 'Auftragsdaten, Sendungsstatus und Abrechnungen fließen über APIs zwischen Ihren Systemen und denen Ihrer Kunden, statt per E-Mail und Tabelle.',
      },
    ],
    serviceIds: ['software', 'mobile', 'webapp', 'operations'],
    projectSlugs: ['emma-solution', 'teretnjaci'],
    postSlugs: ['logistiksoftware-web-api-mobile', 'web-app-oder-native-app', 'schnittstellen-api-entwicklung'],
    faqs: [
      {
        question: 'Entwickelt Gentle Group Studios Software für Logistikunternehmen in Dortmund?',
        answer:
          'Ja. Wir entwickeln Logistiksoftware mit Web-Anwendung, Schnittstellen und mobilen Apps und haben dazu eine veröffentlichte Fallstudie (Emma Solution). Unser Sitz ist in Wuppertal, ein Büro in Dortmund haben wir nicht.',
      },
      {
        question: 'Brauchen unsere Fahrer eine native App oder reicht eine Web-App?',
        answer:
          'Das hängt vor allem davon ab, ob die App offline funktionieren, auf Kamera, Standort oder Scanner zugreifen und im Hintergrund laufen muss. Je mehr davon nötig ist, desto eher lohnt sich eine native oder plattformübergreifende App.',
      },
      {
        question: 'Kann eine neue Logistiksoftware an unsere bestehenden Systeme angebunden werden?',
        answer:
          'In der Regel ja, sofern die bestehenden Systeme eine Schnittstelle oder einen Datenexport bieten. Welche Anbindungen möglich sind, klären wir in der Analyse vor Projektbeginn.',
      },
    ],
    nearby: ['ruhrgebiet', 'hagen', 'essen'],
  },
  {
    slug: 'hagen',
    name: 'Hagen',
    kind: 'Stadt',
    seoTitle: 'Software, Web-Apps & Websites für Hagen | Gentle Group Studios',
    metaDescription:
      'Websites, digitale Preisrechner und individuelle Software für Handwerk, Handel und Mittelstand in Hagen – von Gentle Group Studios aus Wuppertal.',
    h1: 'Websites und Software für den Mittelstand in Hagen',
    lead:
      'Gentle Group Studios entwickelt Websites, digitale Preisrechner und individuelle Software für Handwerk, Handel und Mittelstand in Hagen. Wir sitzen im benachbarten Bergischen Land in Wuppertal und kommen nach Absprache gern zu Ihnen.',
    proximity:
      'Hagen liegt rund 25 Kilometer östlich von Wuppertal und ist per S-Bahn und Regionalexpress direkt erreichbar. Termine vor Ort sind deshalb nach Absprache gut möglich.',
    contextHeading: 'Industrie, Handwerk und Handel am Tor zum Sauerland.',
    context: [
      'Hagen gilt als Tor zum Sauerland und ist geprägt von industriellem Mittelstand, Handwerk und Handel. Viele dieser Betriebe kalkulieren Angebote noch von Hand, verwalten Aufträge in Tabellen und haben eine Website, die seit Jahren nicht mehr zum Unternehmen passt.',
      'Hier setzen wir an: mit Werkzeugen, die konkrete Arbeitszeit sparen, etwa einem [digitalen Preisrechner, der Angebote als PDF erstellt](/blog/digitale-preisrechner-vom-angebot-zum-pdf), und mit Websites, die Kunden schnell zur Anfrage führen.',
    ],
    focusHeading: 'Typische Vorhaben für Hagener Betriebe.',
    focus: [
      {
        heading: 'Angebote schneller kalkulieren',
        text: 'Ein Preisrechner stellt Leistungen, Materialien und Preise aus gepflegten Daten zusammen und erzeugt einen Kostenvoranschlag als PDF. Das macht Angebote nachvollziehbar und spart wiederholte Handarbeit.',
      },
      {
        heading: 'Website-Relaunch mit klarer Anfrage',
        text: 'Wenn die Website veraltet ist, auf dem Smartphone schlecht funktioniert oder keine Anfragen bringt, lohnt sich ein [Relaunch](/blog/website-relaunch-wann-er-sich-lohnt) mit klarer Struktur und lokalem Bezug.',
      },
      {
        heading: 'Auftragsabwicklung ohne Tabellenchaos',
        text: 'Aufträge, Termine und Dokumente laufen in einer gemeinsamen Anwendung zusammen, auf die Büro und Mitarbeitende unterwegs zugreifen können.',
      },
    ],
    serviceIds: ['web', 'software', 'powerplatform'],
    projectSlugs: ['skinbloom-preisrechner', 'daily-gourmet'],
    postSlugs: ['digitale-preisrechner-vom-angebot-zum-pdf', 'website-relaunch-wann-er-sich-lohnt', 'excel-durch-individuelle-software-ersetzen'],
    faqs: [
      {
        question: 'Arbeitet Gentle Group Studios für Unternehmen in Hagen?',
        answer:
          'Ja. Unser Sitz ist in Wuppertal, rund 25 Kilometer von Hagen entfernt. Wir arbeiten remote und kommen für Termine nach Absprache zu Ihnen. Ein Büro in Hagen haben wir nicht.',
      },
      {
        question: 'Lohnt sich ein digitaler Preisrechner auch für kleine Betriebe?',
        answer:
          'Ja, wenn Sie häufig ähnliche Angebote aus wiederkehrenden Leistungen und Preisen zusammenstellen. Dann spart ein Preisrechner bei jedem Angebot Zeit und verringert Rechenfehler.',
      },
      {
        question: 'Können Sie auch nur unsere Website erneuern?',
        answer:
          'Ja. Viele Projekte beginnen mit einer neuen Website. Ob später Werkzeuge wie Online-Anfrage, Buchung oder Preisrechner dazukommen, entscheiden Sie Schritt für Schritt.',
      },
    ],
    nearby: ['dortmund', 'remscheid', 'ruhrgebiet'],
  },
  {
    slug: 'solingen',
    name: 'Solingen',
    kind: 'Stadt',
    seoTitle: 'Webdesign & Softwareentwicklung Solingen | Gentle Group Studios',
    metaDescription:
      'Webdesign, Kundenportale und individuelle Software für Hersteller, Handel und Dienstleister in Solingen – von Gentle Group Studios aus Wuppertal.',
    h1: 'Webdesign und Software für Unternehmen in Solingen',
    lead:
      'Gentle Group Studios entwickelt Websites, Kundenportale und individuelle Software für Hersteller, Händler und Dienstleister in Solingen. Unser Sitz ist im direkt angrenzenden Wuppertal, Termine bei Ihnen vor Ort sind unkompliziert möglich.',
    proximity:
      'Solingen grenzt direkt an Wuppertal. Zusammen mit Remscheid bilden beide Städte das Bergische Städtedreieck mit gemeinsamer Industrie- und Handelskammer. Für Workshops und Abstimmungen kommen wir nach Absprache zu Ihnen.',
    contextHeading: 'Qualität aus der Klingenstadt – auch digital.',
    context: [
      'Solingen ist als Klingenstadt international bekannt; die Herkunftsbezeichnung „Solingen“ für Schneidwaren ist gesetzlich geschützt. Viele Hersteller, Manufakturen und Familienunternehmen verkaufen heute auch online oder beliefern Händler im In- und Ausland.',
      'Damit wachsen die digitalen Anforderungen: Eine Website soll Qualität und Herkunft vermitteln, Händler wollen Bestellungen und Unterlagen selbst abrufen, und Produktdaten sollen nicht in Shop, Katalog und Warenwirtschaft getrennt gepflegt werden.',
    ],
    focusHeading: 'Typische Vorhaben für Solinger Unternehmen.',
    focus: [
      {
        heading: 'Websites, die Qualität zeigen',
        text: 'Produkte, Herkunft und Handwerk verständlich erzählen, schnell laden und auf dem Smartphone überzeugen. Auf Wunsch mehrsprachig für internationale Kunden. Mehr zu unserem [Webdesign aus Wuppertal](/leistungen/webdesign-webentwicklung).',
      },
      {
        heading: 'Portale für Händler und Geschäftskunden',
        text: 'Händler sehen Bestellungen, Preise, Lieferstatus und Unterlagen in einem eigenen Zugang. Wann sich das lohnt, beschreibt der Artikel [Kundenportal entwickeln lassen](/blog/kundenportal-entwickeln-lassen).',
      },
      {
        heading: 'Produktdaten an einer Stelle',
        text: 'Über Schnittstellen fließen Produktdaten zwischen Warenwirtschaft, Shop und Katalog, damit Änderungen nur einmal gepflegt werden.',
      },
    ],
    serviceIds: ['web', 'software', 'webapp'],
    projectSlugs: ['daily-gourmet', 'teretnjaci'],
    postSlugs: ['kundenportal-entwickeln-lassen', 'website-relaunch-wann-er-sich-lohnt', 'schnittstellen-api-entwicklung'],
    faqs: [
      {
        question: 'Wie nah ist Gentle Group Studios an Solingen?',
        answer:
          'Unser Sitz ist in Wuppertal, die Städte grenzen direkt aneinander. Termine vor Ort in Solingen sind nach Absprache unkompliziert möglich, ein eigenes Büro in Solingen haben wir nicht.',
      },
      {
        question: 'Können Sie eine mehrsprachige Website umsetzen?',
        answer:
          'Ja. Wir setzen Websites in mehreren Sprachen um, mit sauberer Sprachumschaltung und den passenden technischen Angaben, damit Suchmaschinen jeder Sprachversion die richtigen Seiten zuordnen.',
      },
      {
        question: 'Lohnt sich ein Händlerportal für ein mittelständisches Unternehmen?',
        answer:
          'Ein Händlerportal lohnt sich, wenn Ihr Team regelmäßig dieselben Fragen zu Bestellungen, Preisen oder Unterlagen beantwortet. Oft reicht eine erste Version mit wenigen Funktionen, die später ausgebaut wird.',
      },
    ],
    nearby: ['remscheid', 'duesseldorf', 'koeln'],
  },
  {
    slug: 'remscheid',
    name: 'Remscheid',
    kind: 'Stadt',
    seoTitle: 'Softwareentwicklung & Websites Remscheid | Gentle Group Studios',
    metaDescription:
      'Individuelle Software, Angebotskalkulation, KI-Automatisierung und Websites für Industrie und Mittelstand in Remscheid – von Gentle Group Studios.',
    h1: 'Software und Websites für Industrie und Mittelstand in Remscheid',
    lead:
      'Gentle Group Studios entwickelt individuelle Software, digitale Angebotskalkulation, KI-Automatisierungen und Websites für Unternehmen in Remscheid. Unser Sitz ist im angrenzenden Wuppertal; wir arbeiten remote und kommen für Termine gern zu Ihnen.',
    proximity:
      'Remscheid grenzt direkt an Wuppertal und gehört mit Solingen und Wuppertal zum Bergischen Städtedreieck. Für Analyse-Termine im Betrieb sind wir nach Absprache schnell vor Ort.',
    contextHeading: 'Werkzeugindustrie und Maschinenbau.',
    context: [
      'Remscheid ist traditionell ein Standort der Werkzeugindustrie und des Maschinenbaus, mit vielen spezialisierten, oft exportstarken Mittelständlern und Zulieferern. In solchen Betrieben steckt viel Wissen in Kalkulationen, Variantenlisten und Abläufen, die über Jahre in Tabellen und Köpfen gewachsen sind.',
      'Software hilft dort, wo dieses Wissen verlässlich nutzbar werden soll: Angebote für Varianten schneller kalkulieren, Anfragen automatisch vorsortieren und Daten zwischen Vertrieb, Fertigung und Service teilen. [KI-Automatisierung](/leistungen/ki-automatisierung) setzen wir dabei auf Ihren bestehenden Systemen auf, statt sie zu ersetzen.',
    ],
    focusHeading: 'Typische Vorhaben für Remscheider Unternehmen.',
    focus: [
      {
        heading: 'Angebots- und Variantenkalkulation',
        text: 'Ein digitaler Preisrechner bildet Ihre Kalkulationslogik ab und erzeugt Angebote als PDF. Wie das funktioniert, zeigt der [Preisrechner für Skinbloom](/projekte/skinbloom-preisrechner) aus einer anderen Branche.',
      },
      {
        heading: 'Interne Software statt gewachsener Tabellen',
        text: 'Kalkulationen, Auftragslisten und Prüfprotokolle werden zu einer Anwendung mit Rollen, Prüfungen und Verlauf, damit Wissen nicht an einzelnen Dateien hängt.',
      },
      {
        heading: 'Anfragen automatisch vorsortieren',
        text: 'KI liest eingehende Anfragen und Dokumente aus, ordnet sie zu und bereitet Antworten vor. Die Entscheidung bleibt bei Ihrem Team.',
      },
    ],
    serviceIds: ['software', 'ai', 'web'],
    projectSlugs: ['skinbloom-preisrechner', 'daily-gourmet'],
    postSlugs: ['digitale-preisrechner-vom-angebot-zum-pdf', 'excel-durch-individuelle-software-ersetzen', 'ki-automatisierung-bestehende-systeme'],
    faqs: [
      {
        question: 'Arbeitet Gentle Group Studios für Unternehmen in Remscheid?',
        answer:
          'Ja. Unser Sitz ist im angrenzenden Wuppertal. Wir arbeiten remote und kommen für Workshops und Analyse-Termine nach Absprache in Ihren Betrieb. Ein Büro in Remscheid haben wir nicht.',
      },
      {
        question: 'Kann eine Software unsere bestehende Kalkulationslogik übernehmen?',
        answer:
          'Ja. Wir analysieren gemeinsam mit Ihnen, wie heute kalkuliert wird, und bilden diese Regeln nachvollziehbar in der Software ab. Bestehende Tabellen dienen dabei als Ausgangspunkt und Testgrundlage.',
      },
      {
        question: 'Wie sicher ist KI-Automatisierung für Betriebsdaten?',
        answer:
          'Wir prüfen vor jeder Integration, welche Daten verarbeitet werden, wo sie verarbeitet werden und welche Anbieter dafür in Frage kommen. Sensible Entscheidungen bleiben bei Menschen, die KI bereitet sie vor.',
      },
    ],
    nearby: ['solingen', 'hagen', 'koeln'],
  },
  {
    slug: 'ruhrgebiet',
    name: 'Ruhrgebiet',
    kind: 'Region',
    seoTitle: 'Softwareagentur Ruhrgebiet: Individualsoftware | Gentle Group Studios',
    metaDescription:
      'Individualsoftware, Web-Apps und KI-Automatisierung für Unternehmen im Ruhrgebiet, agil und in Etappen entwickelt von Gentle Group Studios.',
    h1: 'Individualsoftware für Unternehmen im Ruhrgebiet',
    lead:
      'Gentle Group Studios entwickelt Individualsoftware, Web-Apps und KI-Automatisierungen für Unternehmen im Ruhrgebiet – agil, in überschaubaren Etappen und mit funktionierenden Zwischenständen. Unser Sitz ist in Wuppertal, direkt südlich des Ruhrgebiets.',
    proximity:
      'Von Wuppertal aus sind Essen, Bochum und Dortmund per S-Bahn oder Regionalexpress direkt erreichbar. Die laufende Zusammenarbeit organisieren wir remote, Workshops vor Ort vereinbaren wir projektbezogen.',
    contextHeading: 'Strukturwandel braucht Software, die mitwächst.',
    context: [
      'Das Ruhrgebiet ist der größte Ballungsraum Deutschlands und hat sich von Kohle und Stahl zu einer Region mit Dienstleistung, Logistik, Gesundheitswirtschaft, Handel und zahlreichen Hochschulen entwickelt. Viele mittelständische Unternehmen stehen dabei vor derselben Frage: Welche Abläufe lassen sich mit Standardsoftware lösen, und wo braucht es eine eigene Lösung?',
      'Wir entwickeln Individualsoftware dort, wo Standardprodukte nicht zu den Abläufen passen, und zwar [agil in Etappen](/blog/agile-softwareentwicklung-auftraggeber): Sie sehen früh funktionierende Zwischenstände und entscheiden auf dieser Grundlage über die nächsten Schritte.',
    ],
    focusHeading: 'Typische Vorhaben im Ruhrgebiet.',
    focus: [
      {
        heading: 'Individualsoftware für Kernprozesse',
        text: 'Wenn der Ablauf Ihr Geschäft ausmacht, bildet eine [individuelle Software](/leistungen/individuelle-softwareentwicklung) ihn so ab, wie Ihr Team arbeitet, statt das Team an ein Standardprodukt anzupassen.',
      },
      {
        heading: 'Logistik, Handel und Außendienst',
        text: 'Web-Anwendungen für Büro und Disposition, mobile Apps für unterwegs und Schnittstellen zu Partnern, auf einer gemeinsamen Datenbasis.',
      },
      {
        heading: 'KI in bestehenden Abläufen',
        text: 'Dokumente auslesen, Anfragen vorsortieren, Berichte vorbereiten: KI-Automatisierung, die an Ihre vorhandenen Systeme anknüpft.',
      },
    ],
    serviceIds: ['software', 'webapp', 'ai', 'operations'],
    projectSlugs: ['emma-solution', 'daily-gourmet'],
    postSlugs: ['agile-softwareentwicklung-auftraggeber', 'individuelle-software-vs-standardsoftware', 'was-kostet-individuelle-software'],
    faqs: [
      {
        question: 'Arbeitet Gentle Group Studios für Unternehmen im Ruhrgebiet?',
        answer:
          'Ja. Unser Sitz ist in Wuppertal, direkt südlich des Ruhrgebiets. Wir betreuen Unternehmen in Essen, Bochum, Dortmund und der gesamten Region remote und kommen für Workshops nach Absprache vor Ort.',
      },
      {
        question: 'Was bedeutet agile Softwareentwicklung für uns als Auftraggeber?',
        answer:
          'Die Software entsteht in kurzen Etappen. Nach jeder Etappe sehen Sie einen funktionierenden Zwischenstand, geben Rückmeldung und legen gemeinsam mit uns fest, was als Nächstes den größten Nutzen bringt.',
      },
      {
        question: 'Wann lohnt sich Individualsoftware statt Standardsoftware?',
        answer:
          'Wenn Standardsoftware Ihre Abläufe nur mit vielen Umwegen abbildet, mehrere Werkzeuge von Hand verbunden werden oder der Ablauf ein Wettbewerbsvorteil ist. Für Standardaufgaben wie Buchhaltung ist Standardsoftware meist die bessere Wahl.',
      },
    ],
    nearby: ['essen', 'dortmund', 'hagen'],
  },
]

export function findLocation(slug: string): LocationPage | undefined {
  return locations.find((location) => location.slug === slug)
}
