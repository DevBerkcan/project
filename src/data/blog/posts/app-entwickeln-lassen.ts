import type { BlogPost } from '../types'

const post: BlogPost = {
  slug: 'app-entwickeln-lassen',
  title: 'App entwickeln lassen: Ablauf, Kostenfaktoren und die richtige Technologie',
  seoTitle: 'App entwickeln lassen: Ablauf & Kosten',
  category: 'Web-Apps',
  excerpt:
    'Eine eigene App für Kunden oder Mitarbeitende klingt verlockend. Bevor Sie eine App entwickeln lassen, sollten drei Fragen geklärt sein: Braucht es wirklich eine App, für welche Plattformen, und was kostet sie nach dem Launch?',
  metaDescription:
    'App entwickeln lassen: ob es eine App braucht, nativ oder plattformübergreifend, wie der Ablauf aussieht und welche Faktoren die Kosten bestimmen.',
  datePublished: '2026-12-15',
  relatedServiceIds: ['mobile', 'webapp'],
  relatedProjectSlugs: ['emma-solution', 'teretnjaci'],
  body: [
    {
      type: 'paragraph',
      text: 'Kurz gesagt: Eine App lohnt sich, wenn Menschen sie regelmäßig nutzen und sie Funktionen des Smartphones braucht – etwa Kamera, Standort, Push-Benachrichtigungen oder Offline-Betrieb. Für viele Vorhaben reicht eine Web-App im Browser. Wer eine App entwickeln lässt, durchläuft Konzept, Design, Entwicklung von App und Backend, Tests auf echten Geräten und die Veröffentlichung in den App-Stores. Die Kosten hängen vor allem von Plattformen, Funktionen, Schnittstellen und dem laufenden Betrieb ab.',
    },
    { type: 'heading', text: 'Braucht Ihr Vorhaben wirklich eine App?' },
    {
      type: 'paragraph',
      text: 'Nicht immer – für viele Vorhaben reicht eine Web-App. Eine App muss installiert werden. Das ist eine Hürde für Kunden, die Ihr Angebot nur gelegentlich nutzen. Eine Web-App funktioniert dagegen sofort im Browser, auf jedem Gerät und ohne Store. Eine native oder plattformübergreifende App spielt ihre Stärken aus, wenn sie täglich genutzt wird, unterwegs ohne Netz funktionieren muss oder tief auf Gerätefunktionen zugreift. Eine ausführliche Entscheidungshilfe bietet der Artikel [Web-App oder native App?](/blog/web-app-oder-native-app)',
    },
    { type: 'heading', text: 'Nativ, plattformübergreifend oder Progressive Web App?' },
    {
      type: 'list',
      items: [
        'Native App: Getrennt für iOS (Swift) und Android (Kotlin) entwickelt. Beste Integration in das jeweilige System, aber zwei Codebasen.',
        'Plattformübergreifende App: Mit Frameworks wie React Native oder Flutter entsteht eine Codebasis für iOS und Android. Für die meisten Unternehmens-Apps ein guter Kompromiss aus Aufwand und Qualität.',
        'Progressive Web App (PWA): Eine Web-App, die sich auf dem Startbildschirm ablegen lässt und eingeschränkt offline funktioniert. Kein Store nötig, aber weniger Zugriff auf Gerätefunktionen, vor allem unter iOS.',
      ],
    },
    { type: 'heading', text: 'Wie läuft die Entwicklung einer App ab?' },
    {
      type: 'list',
      items: [
        'Analyse und Konzept: Wer nutzt die App, in welcher Situation, und welche Aufgaben soll sie lösen? Daraus entsteht eine priorisierte Funktionsliste für die erste Version.',
        'Design und Prototyp: Klickbare Entwürfe zeigen früh, ob Abläufe auf dem kleinen Bildschirm funktionieren.',
        'Backend und Schnittstellen: Fast jede Unternehmens-App braucht einen Server mit Datenbank, Benutzerverwaltung und Schnittstellen zu bestehenden Systemen.',
        'App-Entwicklung in Etappen: Funktionen entstehen schrittweise mit regelmäßig testbaren Versionen.',
        'Tests auf echten Geräten: Unterschiedliche Bildschirmgrößen, Betriebssystemversionen und schlechte Netzverbindungen.',
        'Veröffentlichung: Einreichung im Apple App Store und bei Google Play, inklusive Prüfung durch die Store-Betreiber. Interne Apps können auch ohne öffentlichen Store-Eintrag verteilt werden.',
        'Betrieb und Updates: Neue Betriebssystemversionen, Sicherheitsupdates und Weiterentwicklung.',
      ],
    },
    { type: 'heading', text: 'Was bestimmt die Kosten einer App?' },
    {
      type: 'list',
      items: [
        'Plattformen: nur Android, nur iOS oder beide – und ob zusätzlich eine Web-Anwendung gebraucht wird.',
        'Funktionen: Login und Rollen, Offline-Betrieb, Push-Benachrichtigungen, Kamera, Karten, Zahlungen.',
        'Backend und Verwaltung: Ein Administrationsbereich, in dem Ihr Team Inhalte und Daten pflegt.',
        'Schnittstellen: Anbindung an CRM, Warenwirtschaft, Buchhaltung oder Systeme von Partnern.',
        'Design: Standardbausteine des Betriebssystems oder ein eigenständiges Erscheinungsbild.',
        'Laufende Kosten: Hosting, Wartung, Anpassungen an neue Betriebssystemversionen sowie die Store-Gebühren – derzeit rund 99 Euro pro Jahr für das Apple-Entwicklerprogramm und einmalig 25 US-Dollar für ein Google-Play-Konto.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Wie bei jeder individuellen Software gilt: Eine kleine erste Version, die einen klaren Ablauf löst, ist günstiger und schneller im Einsatz als eine App, die von Anfang an alles kann. Mehr zu den Kostenfaktoren im Artikel [Was kostet individuelle Software?](/blog/was-kostet-individuelle-software)',
    },
    { type: 'heading', text: 'Beispiele aus unserer Arbeit' },
    {
      type: 'paragraph',
      text: 'Für Emma Solution haben wir eine [Logistik-Plattform mit Web-Anwendung, Backend-API und Android-App](/projekte/emma-solution) entwickelt: Das Büro arbeitet in der Web-Anwendung, unterwegs sind die relevanten Informationen über die App abrufbar – auf derselben Datenbasis.',
    },
    {
      type: 'paragraph',
      text: 'Für Teretnjaci entstand eine [Content-Plattform mit Website sowie Android- und iOS-App](/projekte/teretnjaci). Redaktionelle Inhalte werden einmal in einem Administrationsportal gepflegt und erscheinen automatisch auf allen Kanälen.',
    },
    { type: 'heading', text: 'Worauf Sie bei der Auswahl des Entwicklers achten sollten' },
    {
      type: 'list',
      items: [
        'Kann das Team App, Backend und Schnittstellen aus einer Hand entwickeln?',
        'Gibt es veröffentlichte Apps, die Sie selbst ausprobieren können?',
        'Wer veröffentlicht die App in den Stores, und auf wessen Konto?',
        'Wie sind Wartung und Updates nach dem Launch geregelt?',
        'Gehören Ihnen Quellcode und Daten?',
      ],
    },
    {
      type: 'paragraph',
      text: 'Gentle Group Studios entwickelt Apps für Android und iOS zusammen mit Backend, Web-Anwendung und Schnittstellen – von Wuppertal aus für Unternehmen in NRW und deutschlandweit. Im kostenlosen Erstgespräch klären wir, ob Ihr Vorhaben eine App, eine Web-App oder beides braucht.',
    },
    { type: 'link', text: 'App-Entwicklung aus Wuppertal', to: '/leistungen/app-entwicklung' },
  ],
}

export default post
