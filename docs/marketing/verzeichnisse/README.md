# Agentur- und Branchenverzeichnisse

Stand: 16.12.2026 · Ziel: Gentle Group Studios ist in den Verzeichnissen vertreten, die Interessenten und KI-Assistenten bei der Suche nach einer Agentur nutzen. Hintergrund und Reihenfolge der Maßnahmen: [GEO – Sichtbarkeit in KI-Antworten](../geo/README.md), Abschnitt 5.

Die Texte sind zum Einfügen vorbereitet: Sortlist auf Deutsch, Clutch auf Englisch (englischsprachige Plattform). Für weitere Verzeichnisse dieselben Stammdaten und die deutsche Beschreibung verwenden.

## 1. Stammdaten – überall identisch eintragen

| Feld | Angabe |
| --- | --- |
| Name | Gentle Group Studios |
| Adresse | Girardetstraße 17, 42109 Wuppertal, Deutschland |
| Telefon | +49 175 4701892 |
| E-Mail | office@gentlegroup.de |
| Website | https://www.gentlegroup.de |
| LinkedIn | https://www.linkedin.com/company/gentlegroupstudios/ |
| Google-Unternehmensprofil | https://maps.google.com/?cid=896538338114558197 |
| Logo | `public/logo/gentle-group-studios-navy.png` (heller Hintergrund) oder `public/logo/gentle-group-studios-white.png` (dunkler Hintergrund) |

Quelle der Stammdaten: `src/lib/siteConfig.ts`. Ändern sich dort Angaben, alle Verzeichniseinträge nachziehen.

**Vom Inhaber auszufüllen** – nicht im Projekt belegt, deshalb hier bewusst offen: Gründungsjahr, Teamgröße, Stundensatz bzw. Spanne, Mindest-Projektbudget. Keine geschätzten oder geschönten Werte eintragen.

## 2. Sortlist (sortlist.de)

**Einrichten:** sortlist.de → „Für Agenturen“ → kostenloses Profil. Das Basisprofil reicht; Bezahlpakete bringen zusätzliche Projektausschreibungen, sind für die Sichtbarkeit aber nicht nötig.

**Kurzbeschreibung (Slogan):**

> Softwareagentur aus Wuppertal für individuelle Software, Web-Apps, Websites und KI-Automatisierung.

**Beschreibung:**

> Gentle Group Studios ist eine Softwareagentur mit Sitz in Wuppertal. Wir entwickeln individuelle Software, Web-Apps und SaaS-Produkte, Websites, KI-Automatisierungen sowie CRM- und Buchungssysteme für kleine und mittelständische Unternehmen in NRW und deutschlandweit.
>
> Wir beginnen nicht mit der Technik, sondern mit Ihrem Ablauf: Wo kostet heute Handarbeit Zeit, wo entstehen Fehler, was soll die Software konkret verbessern? Daraus entsteht eine Lösung, die wir in Etappen umsetzen. Sie sehen früh funktionierende Zwischenstände und entscheiden auf dieser Grundlage über die nächsten Schritte. Nach dem Launch bleiben wir Ansprechpartner für Betrieb und Weiterentwicklung.
>
> Technologien: Next.js, React, TypeScript, Microsoft Azure, Vercel und die Microsoft Power Platform – ausgewählt nach Ihrem Vorhaben, nicht umgekehrt.
>
> Das Erstgespräch ist kostenlos.

**Leistungen:** Softwareentwicklung · Web-App-Entwicklung · Webdesign · Webentwicklung · App-Entwicklung · KI · CRM · UX/UI-Design

## 3. Clutch (clutch.co)

**Einrichten:** clutch.co → „Get Listed“ → kostenloses Profil. Clutch prüft das Profil vor der Freischaltung. Bewertungen holt Clutch selbst ein: Sie nennen Kunden, Clutch befragt sie per Formular oder Telefon. Profile mit Bewertungen stehen in den Listen deutlich weiter oben, deshalb 2–3 Kunden darum bitten.

**Tagline:**

> Custom software, web apps and AI automation from Wuppertal, Germany.

**Company summary:**

> Gentle Group Studios is a software studio based in Wuppertal, Germany. We build custom software, web applications and SaaS products, websites, AI automations, and CRM and booking systems for small and mid-sized businesses in North Rhine-Westphalia and across Germany.
>
> We start with your process, not with technology: where manual work costs time, where errors happen, and what the software should measurably improve. We then deliver in short iterations, so you see working software early and decide on the next steps based on real results. After launch we stay on for hosting, maintenance and further development.
>
> Stack: Next.js, React, TypeScript, Microsoft Azure, Vercel and the Microsoft Power Platform. We work in German; the first consultation is free.

**Service lines:** Custom Software Development · Web Development · Mobile App Development · AI Development · UX/UI Design

Die prozentuale Verteilung („service focus“) nach der tatsächlichen Auslastung eintragen.

## 4. Referenzen für beide Plattformen

Nur veröffentlichte Fallstudien verwenden (Quelle: `workProjects` in `src/data/siteContent.ts`). Neue Projekte erst eintragen, wenn die Fallstudie mit Kundenfreigabe online ist.

| Projekt | Beschreibung (DE) | Description (EN) | Link |
| --- | --- | --- | --- |
| Daily Gourmet | Catering-Software, die Speiseplanung, Bestellungen, Produktion, Einkauf und Auslieferung verbindet | Catering software connecting menu planning, orders, production, purchasing and delivery | https://www.gentlegroup.de/projekte/daily-gourmet |
| Skinbloom Buchungssystem | Online-Terminbuchung mit interner Studioverwaltung | Online booking with internal studio management | https://www.gentlegroup.de/projekte/skinbloom-buchungssystem |
| Skinbloom Preisrechner | Kostenvoranschlag als PDF aus gepflegten Leistungen und Preisen | Price calculator generating PDF quotes from maintained services and prices | https://www.gentlegroup.de/projekte/skinbloom-preisrechner |
| Emma Solution | Logistik-Plattform mit Web-Anwendung, API und Android-App | Logistics platform with web app, API and Android app | https://www.gentlegroup.de/projekte/emma-solution |
| Teretnjaci | Content-Plattform mit Website sowie Android- und iOS-App | Content platform with website and Android and iOS apps | https://www.gentlegroup.de/projekte/teretnjaci |

## 5. Nach dem Anlegen

1. **Profil-URLs in `sameAs`:** Jede bestätigte, öffentlich erreichbare Profil-URL in `siteConfig.sameAs` (`src/lib/siteConfig.ts`) und in den Test `seoContract.test.ts` aufnehmen. Nur exakte URLs, die zum Unternehmen gehören.
2. **Bewertungen anfragen:** Persönlich, kurz nach Launch oder Meilenstein, mit direktem Bewertungslink der Plattform. Keine Gegenleistung anbieten, nicht nach Sternen fragen und nicht vorsortieren, welche Kunden gefragt werden; höchstens eine Erinnerung.
3. **Bezahlangebote:** Beide Plattformen bieten nach der Registrierung meist Bezahlpakete an. Für die Sichtbarkeit sind sie nicht nötig.

## 6. Status

| Verzeichnis | Profil-URL | In `sameAs` | Bewertungen | Stand |
| --- | --- | --- | --- | --- |
| Google-Unternehmensprofil | https://maps.google.com/?cid=896538338114558197 | ja | – | bestätigt 16.12.2026 |
| LinkedIn | https://www.linkedin.com/company/gentlegroupstudios/ | ja | – | bestätigt 16.12.2026 |
| Sortlist | – | nein | – | offen |
| Clutch | – | nein | – | offen |
| Bing Places | – | – | – | offen |
| Das Örtliche, Gelbe Seiten, 11880 | – | – | – | offen |
