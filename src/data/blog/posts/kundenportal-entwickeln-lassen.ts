import type { BlogPost } from '../types'

const post: BlogPost = {
  slug: 'kundenportal-entwickeln-lassen',
  title: 'Kundenportal entwickeln lassen: Was es braucht und wann es sich lohnt',
  seoTitle: 'Kundenportal entwickeln lassen: Was es braucht',
  category: 'Softwareentwicklung',
  excerpt:
    'Ein Kundenportal gibt Kunden und Partnern einen eigenen Zugang zu ihren Daten, Bestellungen oder Dokumenten. Welche Funktionen typisch sind, worauf es bei Rollen und Sicherheit ankommt und wie ein Portalprojekt beginnt.',
  metaDescription:
    'Kundenportal entwickeln lassen: typische Funktionen, Rollen und Rechte, Anbindung an bestehende Systeme und wie Sie mit einer ersten Version starten.',
  datePublished: '2026-12-13',
  relatedServiceIds: ['software', 'webapp', 'crm'],
  relatedProjectSlugs: ['daily-gourmet', 'skinbloom-buchungssystem'],
  body: [
    {
      type: 'paragraph',
      text: 'Kurz gesagt: Ein Kundenportal ist ein geschützter Bereich, in dem Kunden oder Partner sich anmelden und selbst erledigen, wofür sie sonst anrufen oder eine E-Mail schreiben würden: Bestellungen aufgeben, den Stand eines Auftrags sehen, Dokumente abrufen oder Daten aktualisieren. Es lohnt sich, wenn Ihr Team regelmäßig dieselben Auskünfte gibt oder Informationen von Hand zwischen Kunden und internen Systemen überträgt.',
    },
    { type: 'heading', text: 'Typische Funktionen eines Kundenportals' },
    {
      type: 'list',
      items: [
        'Bestellungen oder Anfragen direkt im Portal aufgeben',
        'Status von Aufträgen, Lieferungen oder Projekten einsehen',
        'Rechnungen, Verträge und andere Dokumente abrufen',
        'Stammdaten wie Adressen oder Ansprechpartner selbst pflegen',
        'Termine buchen oder verschieben',
        'Nachrichten austauschen, ohne dass Informationen in E-Mail-Verläufen verloren gehen',
      ],
    },
    { type: 'heading', text: 'Rollen und Rechte: der wichtigste Teil' },
    {
      type: 'paragraph',
      text: 'Ein Portal zeigt jedem Nutzer genau die Daten, die ihn betreffen. Das klingt selbstverständlich, ist aber der Kern jedes Portalprojekts: Ein Kunde darf nur seine eigenen Bestellungen sehen, eine Mitarbeiterin des Kunden vielleicht nur bestellen, aber keine Rechnungen öffnen. Diese Rollen werden zu Beginn festgelegt und in der Software konsequent geprüft, nicht nur in der Oberfläche ausgeblendet.',
    },
    { type: 'heading', text: 'Beispiele aus unserer Arbeit' },
    {
      type: 'paragraph',
      text: 'In der [Catering-Software für Daily Gourmet](/projekte/daily-gourmet) bestellen die belieferten Einrichtungen ihre Portionen direkt auf den veröffentlichten Speiseplan. Die Bestellungen stehen danach ohne Abtippen für Produktion, Einkauf und Auslieferung zur Verfügung.',
    },
    {
      type: 'paragraph',
      text: 'Im [Buchungssystem für Skinbloom Aesthetics](/projekte/skinbloom-buchungssystem) wählen Kundinnen und Kunden Leistung und Mitarbeitende selbst online aus. Mitarbeitende haben einen eigenen Kalenderzugang, der auf ihre Termine begrenzt ist, während die Studioleitung den Gesamtüberblick behält.',
    },
    { type: 'heading', text: 'Anbindung an bestehende Systeme' },
    {
      type: 'paragraph',
      text: 'Ein Portal ist selten ein eigenständiges System. Kundendaten liegen im CRM, Rechnungen in der Buchhaltung, Aufträge in einer Fachanwendung. Über Schnittstellen greift das Portal auf diese Daten zu, statt sie doppelt zu führen. Wie das funktioniert, erklärt der Artikel [Schnittstellen und API-Entwicklung](/blog/schnittstellen-api-entwicklung).',
    },
    { type: 'heading', text: 'Standardlösung oder eigene Entwicklung?' },
    {
      type: 'list',
      items: [
        'Viele CRM-, Shop- oder Buchhaltungsprogramme bringen ein einfaches Kundenportal mit. Wenn es Ihre Abläufe abdeckt, ist das der schnellste Weg.',
        'Eine eigene Entwicklung lohnt sich, wenn das Portal Daten aus mehreren Systemen zusammenführen soll, Ihre Abläufe besondere Schritte haben oder das Portal Teil Ihres Angebots ist.',
        'Gestaltung und Bedienung lassen sich bei einer eigenen Lösung vollständig an Ihre Kunden und Ihr Erscheinungsbild anpassen.',
      ],
    },
    { type: 'heading', text: 'Wie ein Portalprojekt beginnt' },
    {
      type: 'list',
      items: [
        'Klären, welche Anfragen Ihr Team heute am häufigsten beantwortet oder bearbeitet.',
        'Rollen festlegen: Wer meldet sich an, und was darf jede Rolle sehen und tun?',
        'Mit einer ersten Version starten, die einen Ablauf vollständig abbildet, zum Beispiel Bestellungen oder Dokumentenabruf.',
        'Das Portal mit echten Nutzern testen und auf dieser Grundlage erweitern.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Was ein Portal kostet, hängt vor allem von der Zahl der Rollen, Funktionen und angebundenen Systeme ab. Die wichtigsten Faktoren erklärt der Artikel [Was kostet individuelle Software?](/blog/was-kostet-individuelle-software)',
    },
    { type: 'link', text: 'Web-App- & SaaS-Entwicklung', to: '/leistungen/web-app-saas-entwicklung' },
  ],
}

export default post
