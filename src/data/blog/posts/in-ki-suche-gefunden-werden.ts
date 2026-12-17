import type { BlogPost } from '../types'

const post: BlogPost = {
  slug: 'in-ki-suche-gefunden-werden',
  title: 'In ChatGPT, Perplexity und Google AI Overviews gefunden werden: GEO und AEO für Unternehmen',
  seoTitle: 'In ChatGPT & KI-Suche gefunden werden',
  category: 'GEO',
  excerpt:
    'Immer mehr Menschen fragen ChatGPT, Perplexity oder Gemini statt eine Suchmaschine, wenn sie einen Dienstleister suchen. Wie KI-Assistenten Unternehmen auswählen und mit welchen Maßnahmen Sie die Chance erhöhen, genannt zu werden.',
  metaDescription:
    'Wie KI-Assistenten Anbieter auswählen und mit welchen Maßnahmen Unternehmen in ChatGPT, Perplexity und Google AI Overviews genannt werden.',
  datePublished: '2026-12-15',
  relatedServiceIds: ['web', 'ai'],
  body: [
    {
      type: 'paragraph',
      text: 'Kurz gesagt: KI-Assistenten nennen Unternehmen, die sie in ihren Suchquellen finden, eindeutig zuordnen und mit Belegen verknüpfen können. Dafür muss Ihre Website technisch für Suchmaschinen und KI-Crawler lesbar sein, Fragen direkt und sachlich beantworten und mit gleichlautenden Angaben auf anderen Websites übereinstimmen. Erwähnungen in Verzeichnissen, Bewertungen und regionalen Medien sind oft entscheidender als die eigene Website.',
    },
    { type: 'heading', text: 'Was bedeuten GEO und AEO?' },
    {
      type: 'paragraph',
      text: 'GEO und AEO sorgen dafür, dass KI-Suchen Ihre Inhalte finden und als Antwort zitieren. Generative Engine Optimization (GEO) bezeichnet Maßnahmen, mit denen Inhalte von KI-gestützten Suchsystemen wie ChatGPT, Perplexity, Gemini, Claude, Copilot oder den Google AI Overviews gefunden, verstanden und zitiert werden. Answer Engine Optimization (AEO) meint fast dasselbe mit Fokus auf direkte Antworten: Inhalte so aufzubereiten, dass sie eine konkrete Frage vollständig beantworten. Beide bauen auf klassischem SEO auf, ersetzen es aber nicht.',
    },
    { type: 'heading', text: 'Wie wählen KI-Assistenten Unternehmen aus?' },
    {
      type: 'list',
      items: [
        'Websuche im Hintergrund: Bei Fragen nach aktuellen Anbietern durchsuchen die Assistenten das Web. Je nach Anbieter stammen die Treffer aus dem Google- oder Bing-Index oder aus eigenen Crawlern. Was dort nicht indexiert ist, kann nicht genannt werden.',
        'Mehrere Quellen: Antworten stützen sich häufig auf Verzeichnisse, Vergleichsartikel, Bewertungsportale und Presseberichte. Die eigene Website ist nur eine Quelle unter vielen.',
        'Eindeutige Zuordnung: Wenn Name, Ort und Leistungen überall gleich beschrieben sind, kann ein Modell die Quellen sicher demselben Unternehmen zuordnen.',
        'Zitierbare Aussagen: Kurze, sachliche Sätze mit Ort, Leistung und Beleg werden eher übernommen als Werbesprache.',
      ],
    },
    { type: 'heading', text: 'Sieben Maßnahmen, die die Chance erhöhen, genannt zu werden' },
    {
      type: 'list',
      items: [
        'Indexierung sicherstellen: Website in der Google Search Console und den Bing Webmaster Tools anmelden, Sitemap einreichen und prüfen, ob alle wichtigen Seiten indexiert sind.',
        'Crawler nicht aussperren: In der robots.txt sollten Suchcrawler wie Googlebot und Bingbot sowie die Such-Crawler der KI-Anbieter, etwa OAI-SearchBot und PerplexityBot, zugelassen sein. Inhalte müssen auch ohne JavaScript im HTML stehen.',
        'Antwort zuerst: Jede wichtige Seite beginnt mit einem Absatz, der die Kernfrage in zwei bis drei Sätzen beantwortet. Details folgen danach.',
        'Fragen als Überschriften: Formulieren Sie Zwischenüberschriften so, wie Kunden fragen – „Was kostet …?“, „Wann lohnt sich …?“ – und ergänzen Sie FAQ-Bereiche.',
        'Fakten statt Superlative: Konkrete Angaben zu Ort, Leistungen, Projekten und Ablauf sind zitierbar; „führende Agentur“ ist es nicht.',
        'Strukturierte Daten: Angaben zu Organisation, Leistungen, Artikeln und FAQs nach schema.org machen Inhalte maschinenlesbar.',
        'Drittquellen aufbauen: Einträge in seriösen Branchenverzeichnissen, echte Bewertungen, Erwähnungen durch IHK, Verbände, Partner und Lokalpresse.',
      ],
    },
    { type: 'heading', text: 'Braucht man eine llms.txt?' },
    {
      type: 'paragraph',
      text: 'Nicht zwingend, aber sie kostet wenig und schadet nicht. Die llms.txt ist ein vorgeschlagener Standard: eine Textdatei, die einer KI eine kompakte Übersicht über Ihre Website gibt. Ob und wie stark die großen Anbieter sie auswerten, ist derzeit nicht verlässlich belegt. Der Aufwand ist allerdings gering, und sie schadet nicht. Wir haben sie für gentlegroup.de umgesetzt; wie, beschreibt unser Praxisartikel [Generative Engine Optimization in der Praxis](/blog/generative-engine-optimization-gentlegroup).',
    },
    { type: 'heading', text: 'Was nicht funktioniert' },
    {
      type: 'list',
      items: [
        'Texte, die mit Keywords und Städtenamen überladen sind: Sie werden weder von Menschen noch von Modellen gern zitiert.',
        'Erfundene Kennzahlen, Auszeichnungen oder Kundenstimmen: Widersprüche zu anderen Quellen schwächen das Vertrauen, und irreführende Werbung ist rechtlich angreifbar.',
        'Inhalte nur in Bildern, PDFs oder nachgeladenen Skripten: Was nicht als Text im HTML steht, wird oft nicht erfasst.',
      ],
    },
    { type: 'heading', text: 'Wie messen Sie Ihre Sichtbarkeit in KI-Antworten?' },
    {
      type: 'paragraph',
      text: 'Legen Sie eine feste Liste von Fragen an, die Ihre Kunden stellen würden, etwa „Welche Softwareagentur in Wuppertal kannst du empfehlen?“. Geben Sie diese Fragen einmal im Monat in ChatGPT, Perplexity, Gemini, Copilot und Google ein, jeweils in einem neuen Chat, und notieren Sie, ob Ihr Unternehmen genannt wird, ob die Angaben stimmen und welche Quellen zitiert werden. Die zitierten Quellen zeigen, wo Ihnen noch ein Eintrag oder Artikel fehlt.',
    },
    {
      type: 'paragraph',
      text: 'GEO ergänzt lokales SEO: Wer in der regionalen Suche gut aufgestellt ist, hat auch bessere Chancen in KI-Antworten. Mehr dazu im Artikel [Lokales SEO: So wird Ihr Unternehmen in Ihrer Region gefunden](/blog/lokales-seo-in-der-region-gefunden-werden).',
    },
    {
      type: 'paragraph',
      text: 'Gentle Group Studios entwickelt Websites, die von Anfang an für Suchmaschinen und KI-Systeme lesbar sind: vorgerenderte Seiten, strukturierte Daten, klare Antworten. Im kostenlosen Erstgespräch sehen wir uns an, wo Ihre Website heute steht.',
    },
    { type: 'link', text: 'Webdesign & Webentwicklung aus Wuppertal', to: '/leistungen/webdesign-webentwicklung' },
  ],
}

export default post
