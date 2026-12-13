import type { BlogPost } from '../types'

const post: BlogPost = {
  slug: 'schnittstellen-api-entwicklung',
  title: 'Schnittstellen und API-Entwicklung: Systeme verbinden statt Daten kopieren',
  seoTitle: 'Schnittstellen & API-Entwicklung: Systeme verbinden',
  category: 'Softwareentwicklung',
  excerpt:
    'Wenn Shop, CRM, Buchhaltung und eigene Software nicht miteinander sprechen, werden Daten von Hand übertragen. Was eine Schnittstelle ist, welche Arten es gibt und worauf es bei der Entwicklung ankommt.',
  metaDescription:
    'Was eine API-Schnittstelle ist, wann sich eine eigene Schnittstelle lohnt und worauf es bei Sicherheit, Fehlerbehandlung und Dokumentation ankommt.',
  datePublished: '2026-12-13',
  relatedServiceIds: ['software', 'webapp', 'ai'],
  relatedProjectSlugs: ['emma-solution', 'teretnjaci'],
  body: [
    {
      type: 'paragraph',
      text: 'Kurz gesagt: Eine Schnittstelle, englisch API, ist eine fest vereinbarte Art, auf die zwei Programme Daten austauschen. Statt dass jemand Bestellungen aus dem Shop in die Buchhaltung abtippt, übergibt das eine System die Daten automatisch an das andere. Eine eigene Schnittstelle lohnt sich, wenn regelmäßig dieselben Daten von Hand übertragen werden oder mehrere Anwendungen, etwa eine Web-App und eine mobile App, auf denselben Datenbestand zugreifen sollen.',
    },
    { type: 'heading', text: 'Woran Sie erkennen, dass eine Schnittstelle fehlt' },
    {
      type: 'list',
      items: [
        'Daten werden aus einem Programm exportiert und in ein anderes importiert oder abgetippt.',
        'Dieselben Kundendaten existieren in mehreren Systemen und stimmen nicht überein.',
        'Mitarbeitende fragen telefonisch nach, weil der Stand in ihrem System fehlt.',
        'Eine neue App oder ein Kundenportal soll Daten nutzen, die heute nur intern vorliegen.',
      ],
    },
    { type: 'heading', text: 'Welche Arten von Anbindungen es gibt' },
    {
      type: 'list',
      items: [
        'Vorhandene Schnittstellen nutzen: Viele Programme, etwa Shops, CRM- oder Buchhaltungssysteme, bieten bereits eine API. Dann wird nur die Verbindung zwischen beiden Systemen entwickelt.',
        'Webhooks: Ein System meldet ein Ereignis, zum Beispiel „neue Bestellung“, sofort an ein anderes, statt dass regelmäßig nachgefragt wird.',
        'Eigene API: Ihre Software stellt selbst eine Schnittstelle bereit, damit Web-App, mobile App oder Partner auf dieselben Daten zugreifen.',
        'Dateiaustausch: Wenn ein System keine API anbietet, kann ein automatisierter Import und Export von Dateien eine Übergangslösung sein.',
      ],
    },
    { type: 'heading', text: 'Beispiele aus unserer Arbeit' },
    {
      type: 'paragraph',
      text: 'Für Emma Solution haben wir neben der Web-Anwendung eine Backend-API und eine Android-App entwickelt. Die [Logistik-Management-Plattform für Emma Solution](/projekte/emma-solution) stellt die Daten über diese Schnittstelle bereit, sodass Büro und mobile Nutzung auf denselben Bestand zugreifen.',
    },
    {
      type: 'paragraph',
      text: 'Bei [Teretnjaci](/projekte/teretnjaci) werden redaktionelle Inhalte einmal im Administrationsportal gepflegt und über Website, Android- und iOS-App veröffentlicht. Auch hier sorgt eine gemeinsame Datenbasis dafür, dass nicht jeder Kanal getrennt gepflegt werden muss.',
    },
    { type: 'heading', text: 'Worauf es bei der Entwicklung ankommt' },
    {
      type: 'list',
      items: [
        'Datenmodell zuerst: Welche Daten gehören zu welchem System, und welches System ist bei Widersprüchen führend?',
        'Sicherheit: Zugriff nur mit Authentifizierung, nur auf die nötigen Daten und über verschlüsselte Verbindungen.',
        'Fehlerbehandlung: Was passiert, wenn ein System nicht erreichbar ist? Gute Schnittstellen wiederholen Übertragungen und melden Fehler, statt Daten stillschweigend zu verlieren.',
        'Versionierung: Änderungen an der Schnittstelle dürfen bestehende Anwendungen nicht unbemerkt brechen.',
        'Dokumentation: Eine beschriebene Schnittstelle lässt sich später von anderen Entwicklern oder Partnern nutzen.',
        'Überwachung: Im laufenden Betrieb sollte sichtbar sein, ob Übertragungen funktionieren.',
      ],
    },
    { type: 'heading', text: 'Schnittstellen als Grundlage für Automatisierung und KI' },
    {
      type: 'paragraph',
      text: 'Automatisierte Abläufe und KI-Agenten sind nur so gut wie ihr Zugriff auf Ihre Systeme. Wer Daten heute zwischen Programmen kopiert, schafft mit einer Schnittstelle die Voraussetzung, um Arbeitsschritte später zu automatisieren. Mehr dazu im Artikel [KI-Agent oder Chatbot?](/blog/ki-agent-oder-chatbot)',
    },
    {
      type: 'paragraph',
      text: 'Ob eine Anbindung mit vorhandenen Schnittstellen möglich ist oder eine eigene API sinnvoll ist, klären wir in einer kurzen Analyse Ihrer Systeme.',
    },
    { type: 'link', text: 'Individuelle Softwareentwicklung und Schnittstellen', to: '/leistungen/individuelle-softwareentwicklung' },
  ],
}

export default post
