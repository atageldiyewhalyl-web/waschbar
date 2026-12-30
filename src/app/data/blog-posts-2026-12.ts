// Ratgeber posts from 5 Dec 2026: two Ludwigshafen location posts and three posts for business customers
// (Firmenkarte). Facts used: prices from the Ludwigshafen payment terminal, detergent included, opening hours
// 06–24 daily, 7 kg / 15 kg machines, Pet + Cleaning Station, Firmenkarte "persönliches Angebot auf Anfrage".
// 30 Dec 2026: Matratzenschoner & Topper waschen (self-service, 15 kg drum, Mitgliedskarte).
import type { BlogPost } from "./blog-posts";

const SITE = "https://www.waschbar.eu";
const DATE = "2026-12-05";

type Faq = { q: string; a: string };
type HowToStep = { name: string; text: string };

type Draft = Omit<BlogPost, "schema" | "author" | "date" | "bodyMarkdown"> & {
  body: string;
  faqs: Faq[];
  date?: string;
  howto?: { name: string; steps: HowToStep[] };
};

function faqMarkdown(faqs: Faq[]) {
  return faqs.map((faq) => `**${faq.q}**\n${faq.a}`).join("\n\n");
}

function build(d: Draft): BlogPost {
  const url = `${SITE}/ratgeber/${d.slug}`;
  const date = d.date ?? DATE;
  const bodyMarkdown = d.body.replace("{{FAQ}}", faqMarkdown(d.faqs)).trim();
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: d.title,
      description: d.metaDescription,
      image: [`${SITE}${d.heroImage}`],
      datePublished: date,
      dateModified: date,
      author: { "@id": `${SITE}/#organization` },
      publisher: { "@id": `${SITE}/#organization` },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      inLanguage: "de-DE",
    },
  ];
  if (d.howto) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}#howto`,
      name: d.howto.name,
      step: d.howto.steps.map((step, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: step.name,
        text: step.text,
      })),
    });
  }
  graph.push({
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: d.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  });
  return {
    slug: d.slug,
    title: d.title,
    titleTag: d.titleTag,
    metaDescription: d.metaDescription,
    category: d.category,
    author: "Waschbar Team",
    date,
    primaryKeyword: d.primaryKeyword,
    secondaryKeywords: d.secondaryKeywords,
    intent: d.intent,
    heroImage: d.heroImage,
    heroImageAlt: d.heroImageAlt,
    bodyImage: d.bodyImage,
    bodyImageAlt: d.bodyImageAlt,
    bodyMarkdown,
    schema: {
      "@context": "https://schema.org",
      "@graph": graph,
    },
  };
}

// ---------------------------------------------------------------------------
// Ludwigshafen 1: "Wäscherei Ludwigshafen" (110/month) + "Textilreinigung Ludwigshafen" (70/month)
// ---------------------------------------------------------------------------

const waescherei = build({
  slug: "waescherei-ludwigshafen-waschsalon-reinigung",
  title: "Wäscherei in Ludwigshafen: Waschsalon, Reinigung oder Wäscheservice?",
  titleTag: "Wäscherei Ludwigshafen: Waschsalon, Reinigung oder Service?",
  metaDescription:
    "Wäscherei in Ludwigshafen gesucht? So unterscheiden sich SB-Waschsalon, Textilreinigung und Wäscheservice, und welche Lösung für welche Wäsche passt.",
  category: "Ludwigshafen",
  primaryKeyword: "wäscherei ludwigshafen",
  secondaryKeywords: [
    "waschsalon ludwigshafen",
    "textilreinigung ludwigshafen",
    "sb waschsalon ludwigshafen",
    "wäsche waschen lassen ludwigshafen",
    "bettdecke waschen ludwigshafen",
  ],
  intent: "local",
  heroImage: "/images/ludwigshafen/waschbar-ludwigshafen-storefront-ai.webp",
  heroImageAlt: "Eingang von Waschbar Ludwigshafen an der Prinzregentenstraße 60 am Abend",
  bodyImage: "/images/ludwigshafen/waschbar-ludwigshafen-interior-wash-dry.webp",
  bodyImageAlt: "Waschmaschinen und Trockner im SB-Waschsalon Waschbar Ludwigshafen",
  body: `Wer in Ludwigshafen nach einer **Wäscherei** sucht, meint oft drei verschiedene Dinge: einen **SB-Waschsalon**, in dem man selbst wäscht, eine **Textilreinigung** für Anzug und Mantel, oder einen **Wäscheservice**, der Wäsche abholt und gewaschen zurückbringt. Welche Lösung passt, hängt davon ab, was du waschen willst und wie schnell du es zurück brauchst. Für Alltagswäsche, Handtücher und Bettdecken ist der Waschsalon meist die schnellste und günstigste Wahl, für empfindliche Kleidung die Reinigung.

Dieser Ratgeber erklärt die Unterschiede und hilft dir, in Ludwigshafen die richtige Adresse für deine Wäsche zu finden.

## Drei Wege, Wäsche waschen zu lassen

**SB-Waschsalon:** Du bringst deine Wäsche mit, wählst am Kassenautomaten eine Maschine und wäschst und trocknest selbst. Das geht ohne Termin und dauert meist rund eine Stunde. Bezahlt wird pro Waschgang.

**Textilreinigung:** Die Reinigung nimmt Kleidungsstücke an, die nicht in die Waschmaschine dürfen, und reinigt sie chemisch oder mit Spezialverfahren. Typisch sind Anzüge, Kostüme, Mäntel, Seide oder Hemden mit Bügelservice. Abgerechnet wird pro Teil, die Kleidung holst du nach einigen Tagen ab.

**Wäscheservice:** Ein Dienstleister holt die Wäsche ab, wäscht und faltet sie und liefert sie zurück. Das ist bequem, kostet aber mehr und richtet sich nach festen Abhol- und Lieferterminen.

## Was gehört wohin?

| Wäsche | Passende Lösung |
|---|---|
| Alltagswäsche, T-Shirts, Jeans, Unterwäsche | SB-Waschsalon |
| Handtücher und Bettwäsche | SB-Waschsalon |
| Bettdecken und Kissen (waschbar laut Etikett) | SB-Waschsalon, 15-kg-Trommel |
| Tierdecken und Hundebetten | SB-Waschsalon mit eigener Pet Station |
| Wischmopps und Putzlappen | SB-Waschsalon mit eigener Cleaning Station |
| Anzug, Kostüm, Wollmantel, Seide | Textilreinigung |
| Kleidung mit Symbol „nicht waschen“ | Textilreinigung |

Ein Blick aufs Pflegeetikett entscheidet: Ist ein Waschbottich abgebildet, darf das Teil in die Maschine. Ein durchgestrichener Bottich bedeutet: ab in die Reinigung.

## Warum viele in Ludwigshafen den Waschsalon wählen

Die eigene Maschine ist kaputt, die Bettdecke passt nicht hinein oder die Hausordnung erlaubt am Sonntag kein Waschen: In solchen Fällen ist der Waschsalon die einfachste Lösung. Die Vorteile:

- **Ohne Termin:** Bei [Waschbar Ludwigshafen](/ludwigshafen) an der Prinzregentenstraße 60 ist täglich von 06:00 bis 24:00 Uhr geöffnet, auch sonn- und feiertags.
- **Schnell zurück:** Ein Waschgang dauert ab 29 Minuten, im Trockner ist die Wäsche meist nach 20 bis 30 Minuten trocken.
- **Große Mengen auf einmal:** Mehrere Maschinen laufen gleichzeitig, die 15-kg-Trommel schafft auch Bettdecken.
- **Waschmittel inklusive:** Waschmittel und Weißspüler sind im Preis enthalten.
- **Klare Preise:** Waschen ab 4,50 € (7 kg) bzw. ab 9,00 € (15 kg), Trocknen 2,00 € pro 10 Minuten. Alle Details stehen im Ratgeber [Waschsalon Ludwigshafen: Was kosten Waschen und Trocknen?](/ratgeber/waschsalon-ludwigshafen-preise-kosten).

## So läuft ein Besuch im Waschsalon ab

1. **Wäsche sortieren** nach Farbe und Temperatur, am besten schon zu Hause.
2. **Maschine am Kassenautomaten wählen.** Der Bildschirm zeigt, welche Maschine frei ist, und jedes Programm mit Preis.
3. **Waschmittel gratis mit auswählen.** Die Ausgabe gibt es dann frei.
4. **Waschen, dann trocknen.** In rund einer Stunde ist die Wäsche fertig.

Wer zum ersten Mal kommt, findet alle Schritte im Ratgeber [SB-Waschsalon: Der erste Besuch](/ratgeber/sb-waschsalon-erster-besuch-ablauf).

## Und wenn ein Betrieb regelmäßig Wäsche hat?

Für Gastronomie, Hotels, Ferienwohnungen, Salons oder Handwerksbetriebe gibt es die [Waschbar Firmenkarte](/firmenkarte). Das Team wäscht Berufswäsche selbst im Waschsalon und bezahlt mit einer Karte für das Unternehmen. Das Angebot wird persönlich auf die Wäschemenge abgestimmt.

## Häufige Fragen zur Wäscherei in Ludwigshafen

{{FAQ}}

## Fazit: Erst das Etikett, dann die Adresse

Alltagswäsche, Handtücher, Bettwäsche und Bettdecken wäschst du in Ludwigshafen am schnellsten selbst im SB-Waschsalon. Für Anzug, Seide und alles mit „nicht waschen“-Symbol ist die Textilreinigung die richtige Wahl. [Waschbar Ludwigshafen](/ludwigshafen) ist täglich von 6 bis 24 Uhr für dich da.`,
  faqs: [
    {
      q: "Ist Waschbar eine Wäscherei mit Abgabeservice?",
      a: "Nein. Waschbar ist ein SB-Waschsalon: Du wäschst und trocknest deine Wäsche selbst an modernen Maschinen. Dafür geht es ohne Termin und du hast deine Wäsche in rund einer Stunde zurück.",
    },
    {
      q: "Wo finde ich einen Waschsalon in Ludwigshafen?",
      a: "Waschbar Ludwigshafen liegt an der Prinzregentenstraße 60 in 67063 Ludwigshafen am Rhein und ist täglich von 06:00 bis 24:00 Uhr geöffnet, auch sonn- und feiertags.",
    },
    {
      q: "Kann ich im Waschsalon auch einen Anzug waschen?",
      a: "Nur, wenn das Pflegeetikett Waschen erlaubt. Die meisten Anzüge, Wollmäntel und Seidenteile gehören in eine Textilreinigung. Im Waschsalon wäschst du Alltagswäsche, Handtücher, Bettwäsche und waschbare Bettdecken.",
    },
    {
      q: "Muss ich Waschmittel mitbringen?",
      a: "Nein. Bei Waschbar Ludwigshafen sind Waschmittel und Weißspüler im Preis enthalten. Du wählst sie am Kassenautomaten mit aus.",
    },
    {
      q: "Wie lange dauert Waschen und Trocknen im Waschsalon?",
      a: "Ein Waschgang dauert ab 29 Minuten, das Trocknen meist 20 bis 30 Minuten. Mit Waschen und Trocknen bist du also in rund einer Stunde fertig.",
    },
  ],
});

// ---------------------------------------------------------------------------
// Ludwigshafen 2: prices ("waschsalon ludwigshafen" 170/month, "sb waschsalon ludwigshafen" 110/month)
// ---------------------------------------------------------------------------

const preise = build({
  slug: "waschsalon-ludwigshafen-preise-kosten",
  title: "Waschsalon Ludwigshafen: Was kosten Waschen und Trocknen?",
  titleTag: "Waschsalon Ludwigshafen Preise: Waschen & Trocknen",
  metaDescription:
    "Was kostet der Waschsalon in Ludwigshafen? Alle Preise bei Waschbar: 7 kg ab 4,50 €, 15 kg ab 9,00 €, Trockner 2 € pro 10 Min., Waschmittel inklusive. Mit Rechenbeispielen.",
  category: "Ludwigshafen",
  primaryKeyword: "waschsalon ludwigshafen preise",
  secondaryKeywords: [
    "waschsalon ludwigshafen",
    "sb waschsalon ludwigshafen",
    "was kostet waschsalon",
    "waschsalon kosten trockner",
    "waschsalon preise 15 kg",
  ],
  intent: "commercial",
  heroImage: "/images/ludwigshafen/waschbar-ludwigshafen-step-1-terminal.webp",
  heroImageAlt: "Hand wählt am Kassenautomaten von Waschbar Ludwigshafen ein Waschprogramm",
  bodyImage: "/images/waschbar-program-7kg-cropped.webp",
  bodyImageAlt: "Programmauswahl mit Preisen am Kassenautomaten für die 7-kg-Waschmaschine",
  body: `Im **Waschsalon in Ludwigshafen** zahlst du bei Waschbar pro Waschgang: **ab 4,50 € für die 7-kg-Maschine** und **ab 9,00 € für die 15-kg-Maschine**. Der **Trockner kostet 2,00 € pro 10 Minuten**, meist reichen 20 bis 30 Minuten. **Waschmittel und Weißspüler sind immer inklusive.** Eine normale Ladung Wäsche, gewaschen und getrocknet, kostet damit meist zwischen 8,50 und 10,50 €.

Hier findest du alle Preise, wie sie am Kassenautomaten stehen, dazu Rechenbeispiele und Tipps, wie du im Waschsalon sparst.

## Die Preise im Überblick

| Programm | 7-kg-Maschine | 15-kg-Maschine |
|---|---|---|
| 30 °, 40 ° oder 60 ° ohne Vorwäsche | 4,50 € | 9,00 € |
| 90 ° ohne Vorwäsche | 5,00 € | 10,00 € |
| Programme mit Vorwäsche (30–90 °) | 5,00 € | 10,00 € |
| Wolle | 5,00 € | 10,00 € |
| Nur Spülen und Schleudern | 1,00 € | 2,00 € |
| **Trockner** | 2,00 € pro 10 Minuten | |

Am Kassenautomaten siehst du jedes Programm mit seinem Preis, bevor du bezahlst. Für die meisten Ladungen reicht 30, 40 oder 60 Grad ohne Vorwäsche, also der Grundpreis.

## Waschmittel ist schon dabei

Anders als in vielen Waschsalons musst du bei Waschbar Ludwigshafen kein Waschmittel mitbringen. Waschmittel und Weißspüler sind im Preis enthalten. Du wählst sie am Kassenautomaten mit aus, dann gibt die Ausgabe sie frei. Das spart Geld und das Schleppen einer Waschmittelpackung.

## Rechenbeispiele: So viel kostet ein Waschtag

**Wochenwäsche für eine Person (3–4 kg):** eine 7-kg-Maschine bei 40 °C für 4,50 € plus 30 Minuten Trockner für 6,00 €. **Zusammen 10,50 €.**

**Bettwäsche und Handtücher (5–7 kg):** eine 7-kg-Maschine bei 60 °C für 4,50 € plus 30 Minuten Trockner für 6,00 €. **Zusammen 10,50 €.**

**Zwei Bettdecken und vier Kissen:** eine 15-kg-Maschine für 9,00 € plus 40 bis 60 Minuten Trockner für 8,00 bis 12,00 €, damit die Füllung ganz trocken wird. **Zusammen 17,00 bis 21,00 €.**

**Familienwäsche (10–14 kg, gut sortiert):** eine 15-kg-Maschine für 9,00 € plus 30 Minuten Trockner für 6,00 €. **Zusammen 15,00 €.** Bei verschiedenen Farben sind zwei 7-kg-Maschinen sinnvoller, die zusammen ebenfalls 9,00 € kosten.

## 7 oder 15 kg: Was ist günstiger?

Zwei volle 7-kg-Ladungen kosten 9,00 €, genauso viel wie eine 15-kg-Ladung. Die große Trommel spart also kein Geld, aber Zeit und einen Trocknergang. Wenn deine Wäsche unter 7 kg wiegt, ist die kleine Maschine mit 4,50 € die günstigere Wahl. Für sperrige Teile wie Bettdecken ist die 15-kg-Trommel die richtige, weil sich die Füllung darin frei bewegen kann. Welche Menge in welche Trommel passt, erklärt der Ratgeber [Wie viel Wäsche passt in die 7-kg- und 15-kg-Trommel?](/ratgeber/wie-viel-waesche-passt-in-7-kg-15-kg-trommel).

## So sparst du im Waschsalon

- **Trommel voll nutzen.** Eine Handbreit Platz oben lassen, sonst lohnt die Maschine sich erst voll.
- **Grundprogramm wählen.** 40 oder 60 Grad ohne Vorwäsche reichen für fast alles. 90 Grad nur für stark verschmutzte, kochfeste Baumwolle.
- **Gut schleudern lassen.** Je trockener die Wäsche aus der Maschine kommt, desto weniger Trocknerminuten brauchst du.
- **Mitgliedskarte nutzen.** Mit der [Waschbar Mitgliedskarte](/rabattkarte) sparst du 10 % auf jeden Waschgang und jeden Trockner. Zeitlich begrenzt gibt es beim Kauf 6,50 € Startguthaben.

## Waschsalon oder eigene Maschine?

Eine eigene Waschmaschine kostet Anschaffung, Strom, Wasser, Waschmittel und Platz. Wer wenig wäscht, keinen Anschluss hat oder große Teile waschen will, fährt im Waschsalon oft günstiger. Eine ausführliche Rechnung findest du im [Kostenvergleich Waschsalon oder eigene Waschmaschine](/ratgeber/waschsalon-oder-eigene-waschmaschine-kosten).

## Häufige Fragen zu den Preisen

{{FAQ}}

## Fazit

Im Waschsalon Ludwigshafen zahlst du ab 4,50 € pro Waschgang und 2,00 € pro 10 Minuten Trockner, Waschmittel inklusive. Eine Ladung gewaschen und getrocknet kostet meist rund 10 €. [Waschbar Ludwigshafen](/ludwigshafen) an der Prinzregentenstraße 60 ist täglich von 6 bis 24 Uhr geöffnet.`,
  faqs: [
    {
      q: "Was kostet ein Waschgang im Waschsalon Ludwigshafen?",
      a: "Bei Waschbar Ludwigshafen kostet ein Waschgang in der 7-kg-Maschine ab 4,50 € und in der 15-kg-Maschine ab 9,00 €. Programme mit 90 Grad, Vorwäsche oder Wolle kosten 5,00 € bzw. 10,00 €.",
    },
    {
      q: "Was kostet der Trockner?",
      a: "Der Trockner kostet 2,00 € pro 10 Minuten. Für eine normale Ladung reichen meist 20 bis 30 Minuten, also 4,00 bis 6,00 €. Bettdecken brauchen oft länger.",
    },
    {
      q: "Ist Waschmittel im Preis enthalten?",
      a: "Ja. Waschmittel und Weißspüler sind bei Waschbar Ludwigshafen inklusive. Du wählst sie am Kassenautomaten mit aus.",
    },
    {
      q: "Was kostet es, eine Bettdecke im Waschsalon zu waschen?",
      a: "Eine oder zwei Bettdecken wäschst du in der 15-kg-Maschine für 9,00 €. Dazu kommen meist 40 bis 60 Minuten Trockner für 8,00 bis 12,00 €, damit die Füllung vollständig trocknet.",
    },
    {
      q: "Gibt es Rabatt im Waschsalon?",
      a: "Mit der Waschbar Mitgliedskarte sparst du 10 % auf jeden Waschgang und jeden Trockner. Die Karte kaufst du direkt im Waschsalon. Für Betriebe gibt es die Firmenkarte mit persönlichem Angebot.",
    },
  ],
});

// ---------------------------------------------------------------------------
// Firmenkunden 1: Ferienwohnung & Monteurzimmer ("monteurzimmer ludwigshafen" 40/month on the guest side)
// ---------------------------------------------------------------------------

const ferienwohnung = build({
  slug: "ferienwohnung-monteurzimmer-waesche-organisieren",
  title: "Wäsche für Ferienwohnung und Monteurzimmer: Bettwäsche und Handtücher richtig organisieren",
  titleTag: "Ferienwohnung & Monteurzimmer: Wäsche richtig organisieren",
  metaDescription:
    "Bettwäsche und Handtücher nach jedem Gästewechsel: So planen Gastgeber von Ferienwohnungen und Monteurzimmern in Ludwigshafen und Heidelberg ihre Wäsche.",
  category: "Firmenkunden",
  primaryKeyword: "wäsche ferienwohnung",
  secondaryKeywords: [
    "monteurzimmer wäsche",
    "bettwäsche ferienwohnung waschen",
    "airbnb wäsche",
    "monteurzimmer ludwigshafen",
    "hotelwäsche waschen",
  ],
  intent: "informational",
  heroImage: "/images/firmenkarte/waschbar-firmenkarte-ind-hotel.webp",
  heroImageAlt: "Gefaltete weiße Bettwäsche, Handtücher und Kissen für Ferienwohnung und Monteurzimmer",
  bodyImage: "/images/firmenkarte/waschbar-firmenkarte-hero-wide.webp",
  bodyImageAlt: "Wäschewagen mit gefalteter Bettwäsche und Handtüchern im Waschsalon",
  body: `Wer eine **Ferienwohnung** oder **Monteurzimmer** vermietet, wäscht nach jedem Gästewechsel Bettwäsche und Handtücher. Damit das nicht zum Engpass wird, brauchen Sie drei Dinge: **genug Wäsche-Sets pro Bett**, einen **festen Ablauf** für den Wechsel und eine Möglichkeit, **große Mengen schnell** zu waschen und zu trocknen. Bettwäsche und Handtücher sollten bei **60 °C** gewaschen werden, damit sie hygienisch sauber sind.

Dieser Ratgeber zeigt, wie Gastgeber in Ludwigshafen und Heidelberg ihre Wäsche planen und dabei Zeit sparen.

## Wie viele Wäsche-Sets pro Bett?

Eine bewährte Faustregel aus der Hotellerie sind **drei Sets pro Bett**: eines liegt im Zimmer, eines ist in der Wäsche, eines bleibt als Reserve im Schrank. So sind Sie auch bei kurzen Abständen zwischen zwei Gästen nie ohne frische Bettwäsche. Für Handtücher gilt dasselbe: pro Gast mindestens ein Duschtuch und ein Handtuch, dreifach vorrätig.

**Ein Set für ein Doppelbett** umfasst typischerweise zwei Bettbezüge, zwei Kissenbezüge, ein Spannbettlaken, zwei Duschtücher, zwei Handtücher und einen Badvorleger.

## Wie viel Wäsche fällt pro Gästewechsel an?

| Teil | Gewicht trocken (ca.) |
|---|---|
| Bettbezug | 0,6–1,0 kg |
| Kissenbezug | 0,1–0,2 kg |
| Spannbettlaken | 0,3–0,5 kg |
| Duschtuch 70 × 140 cm | 0,5–0,8 kg |
| Handtuch 50 × 100 cm | 0,3–0,5 kg |

Ein Wechsel für ein Doppelbett mit Handtüchern ergibt so rund **4 bis 6 kg Wäsche**. In eine **15-kg-Waschmaschine** passen damit die Wäsche von etwa **zwei bis drei Doppelbetten** in einem Waschgang. Bei einem Monteurzimmer mit vier Einzelbetten kommen Sie bei einem kompletten Wechsel ähnlich auf eine volle 15-kg-Ladung.

## Bei welcher Temperatur waschen?

- **Bettwäsche und Handtücher: 60 °C.** Das ist der übliche Standard für Wäsche, die mehrere Gäste nacheinander benutzen.
- **Weiße Baumwolle** verträgt meist auch 90 °C. Das lohnt sich bei Flecken oder Grauschleier, ist aber für die normale Wechselwäsche nicht nötig.
- **Bettdecken und Kissen** nach Etikett, meist 40 oder 60 °C, in der großen Trommel, damit die Füllung nicht verklumpt.
- **Weiße Wäsche** ist für Gastgeber praktisch: Sie lässt sich zusammen waschen, Flecken fallen sofort auf und einzelne Teile lassen sich leicht ersetzen.

Gegen Grauschleier bei weißer Wäsche hilft der Ratgeber [Weiße Wäsche wird grau](/ratgeber/weisse-waesche-grauschleier-vermeiden).

## Ein fester Ablauf spart Zeit

1. **Abziehen und sortieren** direkt beim Zimmerwechsel: Bettwäsche und Handtücher getrennt in Wäschesäcke.
2. **Frisches Set aufziehen** aus der Reserve, damit das Zimmer sofort wieder bereit ist.
3. **Gesammelt waschen**, zum Beispiel einmal am Tag oder nach jedem Wechseltag, statt jedes Set einzeln.
4. **Direkt trocknen und falten.** Bettwäsche gleich nach dem Trockner falten, dann knittert sie kaum.
5. **Kontrollieren.** Teile mit Flecken oder Löchern aussortieren, bevor sie wieder in den Schrank kommen.

## Im Waschsalon statt zu Hause waschen

Eine Haushaltsmaschine schafft meist 7 bis 8 kg, und der Trockner braucht oft länger als die Maschine. Bei mehreren Wechseln am selben Tag stauen sich die Ladungen. Im SB-Waschsalon laufen dagegen mehrere Maschinen und Trockner gleichzeitig:

- **15-kg-Maschinen** für Bettwäsche, Decken und viele Handtücher in einem Gang.
- **Täglich von 6 bis 24 Uhr geöffnet**, auch sonntags, wenn viele Gäste abreisen.
- **Waschmittel und Weißspüler inklusive.**
- **In rund einer Stunde** ist eine Ladung gewaschen und getrocknet.

Bei Waschbar finden Sie das in [Ludwigshafen](/ludwigshafen) an der Prinzregentenstraße 60 und in [Heidelberg](/heidelberg) in der Rohrbacher Straße 83-85.

## Die Firmenkarte für Gastgeber

Wer regelmäßig wäscht, kann bei Waschbar die [Firmenkarte](/firmenkarte) nutzen. Sie und Ihre Reinigungskräfte bezahlen an der Maschine mit der Karte für Ihr Unternehmen statt mit privatem Geld. Was die Karte kostet, hängt von Ihrer Wäschemenge ab. Sie erhalten ein persönliches Angebot: [Angebot anfragen](/firmenkarte#anfrage).

## Häufige Fragen zur Wäsche in Ferienwohnung und Monteurzimmer

{{FAQ}}

## Fazit

Drei Sets pro Bett, ein fester Ablauf und genug Maschinenkapazität: Damit wird der Gästewechsel planbar. Bettwäsche und Handtücher wäscht man bei 60 °C, und mit 15-kg-Maschinen ist die Wäsche mehrerer Zimmer in rund einer Stunde erledigt.`,
  faqs: [
    {
      q: "Wie viele Bettwäsche-Sets braucht eine Ferienwohnung pro Bett?",
      a: "Bewährt haben sich drei Sets pro Bett: eines im Zimmer, eines in der Wäsche und eines als Reserve. So ist auch bei kurzen Abständen zwischen zwei Gästen immer frische Bettwäsche da.",
    },
    {
      q: "Bei wie viel Grad wäscht man Bettwäsche für Gäste?",
      a: "Bettwäsche und Handtücher für wechselnde Gäste wäscht man bei 60 °C. Weiße Baumwolle verträgt meist auch 90 °C, das ist bei Flecken oder Grauschleier sinnvoll.",
    },
    {
      q: "Wie viel Wäsche passt in eine 15-kg-Waschmaschine?",
      a: "Ein Gästewechsel für ein Doppelbett mit Handtüchern wiegt rund 4 bis 6 kg. In eine 15-kg-Maschine passt damit die Wäsche von etwa zwei bis drei Doppelbetten in einem Waschgang.",
    },
    {
      q: "Holt Waschbar die Wäsche ab?",
      a: "Nein. Waschbar ist ein SB-Waschsalon. Sie oder Ihre Reinigungskräfte waschen selbst, dafür ohne Abholtermine und täglich von 6 bis 24 Uhr in Ludwigshafen und Heidelberg.",
    },
    {
      q: "Was kostet die Waschbar Firmenkarte?",
      a: "Die Firmenkarte gibt es mit persönlichem Angebot, das sich nach Ihrer Wäschemenge richtet. Zur Orientierung: Ein Waschgang in der 15-kg-Maschine kostet ab 9,00 €, Trocknen 2,00 € pro 10 Minuten, Waschmittel ist inklusive.",
    },
  ],
});

// ---------------------------------------------------------------------------
// Firmenkunden 2: Gastronomie
// ---------------------------------------------------------------------------

const gastronomie = build({
  slug: "gastronomie-waesche-kochjacke-schuerze-geschirrtuch-waschen",
  title: "Wäsche in der Gastronomie: Kochjacken, Schürzen und Geschirrtücher richtig waschen",
  titleTag: "Kochjacke, Schürze & Geschirrtuch waschen: Gastro-Ratgeber",
  metaDescription:
    "Kochjacken, Schürzen, Geschirrtücher und Servietten hygienisch waschen: Temperaturen, Fett- und Soßenflecken, richtig trennen und Zeit sparen im Restaurantalltag.",
  category: "Firmenkunden",
  primaryKeyword: "kochjacke waschen",
  secondaryKeywords: [
    "gastronomie wäsche",
    "geschirrtücher waschen temperatur",
    "schürze waschen",
    "servietten waschen",
    "wäscherei gastronomie",
  ],
  intent: "informational",
  heroImage: "/images/firmenkarte/waschbar-firmenkarte-ind-gastro.webp",
  heroImageAlt: "Weiße Kochjacke, blaue Schürze, Geschirrtücher und Servietten gefaltet",
  bodyImage: "/images/ludwigshafen/waschbar-ludwigshafen-step-2-loading.webp",
  bodyImageAlt: "Handtücher werden in eine Waschmaschine mit orangem Türring geladen",
  body: `In der Gastronomie ist saubere Wäsche Teil der Hygiene: **Kochjacken, Schürzen und Geschirrtücher** sollten täglich gewechselt und bei **mindestens 60 °C** gewaschen werden, weiße Baumwolle bei starker Verschmutzung auch bei **90 °C**. Fett- und Soßenflecken werden **vor dem Waschen** behandelt, Küchenwäsche wird **getrennt** von Servietten und Tischwäsche gewaschen, und auf Weichspüler verzichtet man bei Geschirrtüchern, weil sie sonst schlechter saugen.

Dieser Ratgeber fasst zusammen, wie Restaurants, Cafés und Imbisse ihre Wäsche hygienisch sauber bekommen, ohne dass der Wäscheberg den Betrieb aufhält.

## Warum Gastro-Wäsche besondere Sorgfalt braucht

Wer mit Lebensmitteln arbeitet, muss saubere Arbeitskleidung tragen. Das sehen die europäischen Hygieneregeln für Lebensmittelbetriebe ausdrücklich vor (Verordnung (EG) Nr. 852/2004, Anhang II). Wie oft und wie Sie waschen, legen Sie im eigenen Hygienekonzept fest. Dieser Ratgeber gibt praktische Orientierung und ersetzt keine Beratung durch die Lebensmittelüberwachung.

Dazu kommt: Fett, Eiweiß und Gewürze setzen sich tief in die Fasern. Werden sie nicht gründlich entfernt, riecht die Wäsche schnell und wird grau.

## Was Sie wie waschen

| Textil | Temperatur | Hinweis |
|---|---|---|
| Kochjacke, weiß, Baumwolle | 60 °C, bei starken Flecken 90 °C | Etikett prüfen, Mischgewebe meist max. 60 °C |
| Kochhose, dunkel | 40–60 °C | Auf links waschen, nicht mit Weiß |
| Schürze | 60 °C | Fettflecken vorbehandeln |
| Geschirrtücher | 60–90 °C | Kein Weichspüler |
| Servietten und Tischdecken | 60 °C | Getrennt von Küchenwäsche |
| Putzlappen, Wischbezüge | 60–90 °C | Immer getrennt waschen |

## Flecken richtig vorbehandeln

- **Fett und Öl:** Etwas Spülmittel oder Gallseife einreiben, kurz einwirken lassen und dann waschen. Spülmittel löst Fett, deshalb funktioniert es auch auf Stoff.
- **Tomate, Soßen, Rotwein:** Möglichst früh mit kaltem Wasser ausspülen. Heißes Wasser fixiert manche Flecken.
- **Eiweiß, Blut, Ei:** Immer kalt vorspülen. Hitze lässt Eiweiß gerinnen und macht den Fleck dauerhaft.
- **Kaffee und Tee:** Mit kaltem Wasser ausspülen, bei weißer Baumwolle danach heiß waschen.

Weitere Hausmittel stehen im Ratgeber [Flecken entfernen vor dem Waschgang](/ratgeber/flecken-entfernen-hausmittel-vor-waschgang).

## Trennen, sammeln, waschen

1. **Drei Wäschesäcke in der Küche:** Kochkleidung, Geschirrtücher und Servietten, Putzlappen. So muss am Abend niemand sortieren.
2. **Täglich wechseln:** Kochjacken und Schürzen pro Schicht, Geschirrtücher mehrmals täglich, sobald sie feucht oder verschmutzt sind.
3. **Gesammelt waschen:** Einmal am Tag oder nach dem Service, in großen Ladungen.
4. **Vollständig trocknen:** Feuchte Geschirrtücher sind ein Nährboden für Keime. Lieber zehn Minuten länger im Trockner.

**Putzlappen und Wischbezüge** gehören nie in dieselbe Maschine wie Geschirrtücher. Im Waschsalon gibt es dafür bei Waschbar eine eigene Cleaning Station. Mehr dazu im Ratgeber [Wischmopp und Putzlappen waschen](/ratgeber/wischmopp-putzlappen-waschen).

## Kein Weichspüler bei Geschirrtüchern

Weichspüler legt einen Film auf die Fasern. Geschirrtücher und Handtücher saugen danach schlechter und hinterlassen Schlieren auf Gläsern. Für Gastro-Wäsche reicht ein gutes Waschmittel, bei weißer Wäsche mit Bleiche gegen Grauschleier.

## Selbst waschen im Waschsalon

Viele kleine Betriebe haben keinen Platz für eigene Großmaschinen, und ein Wäscherei-Service bedeutet feste Abholtermine. Die Alternative ist der SB-Waschsalon:

- **15-kg-Maschinen** für die Wäsche eines ganzen Tages in einem Gang.
- **90-Grad-Programm** für stark verschmutzte, kochfeste Baumwolle (5,00 € in der 7-kg-, 10,00 € in der 15-kg-Maschine).
- **Täglich 6 bis 24 Uhr**, also auch nach Küchenschluss.
- **Waschmittel und Weißspüler inklusive.**

Waschbar gibt es in [Ludwigshafen](/ludwigshafen) und [Heidelberg](/heidelberg). Mit der [Waschbar Firmenkarte](/firmenkarte) bezahlt Ihr Team an der Maschine mit der Karte Ihres Betriebs. Das Angebot richtet sich nach Ihrer Wäschemenge: [Angebot anfragen](/firmenkarte#anfrage).

## Häufige Fragen zur Gastro-Wäsche

{{FAQ}}

## Fazit

Täglich wechseln, Flecken vorbehandeln, Küchen-, Tisch- und Putzwäsche trennen und mindestens bei 60 °C waschen: So bleibt Gastro-Wäsche hygienisch und hält länger. Wer keinen Platz für eigene Maschinen hat, wäscht im SB-Waschsalon große Mengen in rund einer Stunde.`,
  faqs: [
    {
      q: "Bei wie viel Grad wäscht man eine Kochjacke?",
      a: "Weiße Kochjacken aus Baumwolle wäscht man bei 60 °C, bei starken Flecken auch bei 90 °C, wenn das Etikett es erlaubt. Kochjacken aus Mischgewebe meist bei maximal 60 °C.",
    },
    {
      q: "Wie oft sollten Geschirrtücher gewechselt werden?",
      a: "In der Gastronomie mehrmals täglich, sobald sie feucht oder verschmutzt sind. Feuchte Geschirrtücher sind ein Nährboden für Keime. Gewaschen werden sie bei 60 bis 90 °C und vollständig getrocknet.",
    },
    {
      q: "Wie bekomme ich Fettflecken aus der Kochjacke?",
      a: "Spülmittel oder Gallseife auf den Fleck geben, kurz einwirken lassen und dann bei 60 °C waschen. Bei weißer Baumwolle kann ein 90-Grad-Waschgang hartnäckige Fettreste lösen.",
    },
    {
      q: "Darf man Putzlappen mit Geschirrtüchern waschen?",
      a: "Nein. Putzlappen und Wischbezüge werden immer getrennt von Küchenwäsche gewaschen. Bei Waschbar gibt es dafür eine eigene Cleaning Station.",
    },
    {
      q: "Was ist die Waschbar Firmenkarte?",
      a: "Mit der Firmenkarte wäscht Ihr Team Berufswäsche selbst in den Waschbar Waschsalons in Ludwigshafen und Heidelberg und bezahlt mit der Karte Ihres Betriebs. Den Preis gibt es als persönliches Angebot.",
    },
  ],
});

// ---------------------------------------------------------------------------
// Firmenkunden 3: Friseur, Kosmetik, Physio
// ---------------------------------------------------------------------------

const salon = build({
  slug: "handtuecher-friseur-kosmetik-physio-waschen",
  title: "Handtücher im Friseursalon, Kosmetikstudio und in der Physiopraxis richtig waschen",
  titleTag: "Handtücher für Friseur, Kosmetik & Physio richtig waschen",
  metaDescription:
    "Färbeflecken, Massageöl und Hygiene: So waschen Friseursalons, Kosmetikstudios und Physiopraxen Handtücher und Liegenbezüge richtig, und was beim Trocknen wichtig ist.",
  category: "Firmenkunden",
  primaryKeyword: "friseurhandtücher waschen",
  secondaryKeywords: [
    "handtücher friseur",
    "handtücher kosmetikstudio waschen",
    "physiotherapie handtücher waschen",
    "massageöl aus handtüchern",
    "liegenbezug waschen",
  ],
  intent: "informational",
  heroImage: "/images/firmenkarte/waschbar-firmenkarte-ind-beauty.webp",
  heroImageAlt: "Gerollte schwarze und graue Friseurhandtücher und weiße Behandlungshandtücher",
  bodyImage: "/images/ludwigshafen/waschbar-ludwigshafen-step-3-done.webp",
  bodyImageAlt: "Frisch getrocknete, gefaltete Handtücher vor der Trocknerwand",
  body: `In Friseursalons, Kosmetikstudios und Physiopraxen fallen jeden Tag viele **Handtücher und Liegenbezüge** an. Gewaschen werden sie bei **60 °C**, damit sie hygienisch sauber sind. **Haarfarbe** lässt sich auf dunklen, farbechten Handtüchern am besten verstecken, **Massageöl** muss gründlich ausgewaschen werden. Wichtig für die Sicherheit: **Mit Öl verschmutzte Textilien** können sich nach dem Trocknen selbst entzünden, wenn sie warm aufeinander liegen. Sie werden deshalb besonders gründlich gewaschen und nach dem Trockner zum Abkühlen ausgebreitet.

Hier lesen Sie, wie Sie die typischen Verschmutzungen im Griff behalten und wie viel Wäsche pro Woche zusammenkommt.

## Wie viel Wäsche fällt an?

Pro Kunde rechnet man meist mit **ein bis zwei Handtüchern**, in der Kosmetik und Physiotherapie kommen **Liegenbezüge oder Auflagen** dazu. Ein Rechenbeispiel:

| Betrieb | Pro Tag | Pro Woche (5 Tage) |
|---|---|---|
| Friseursalon, 25 Kundinnen und Kunden | 25–50 Handtücher | 125–250 Handtücher |
| Kosmetikstudio, 10 Behandlungen | 10–20 Handtücher plus 10 Auflagen | 50–100 Handtücher plus 50 Auflagen |
| Physiopraxis, 30 Behandlungen | 30 Handtücher plus Liegenbezüge | 150 Handtücher plus Bezüge |

Ein Handtuch 50 × 100 cm wiegt trocken etwa 0,3 bis 0,5 kg. **Fünfzig Handtücher** sind also rund **15 bis 25 kg**, ein bis zwei Ladungen in der 15-kg-Waschmaschine.

## Friseur: Haarfarbe und Bleiche

- **Dunkle, farbechte Handtücher** verwenden. Schwarz oder Anthrazit zeigt Färbeflecken kaum, weiße Handtücher werden schnell fleckig.
- **Farbe schnell ausspülen.** Frische Haarfarbe mit kaltem Wasser aus dem Handtuch spülen, bevor sie antrocknet.
- **Bleichmittel und Blondierung** hinterlassen helle Flecken auf dunklen Handtüchern. Für Blondierungen ein eigenes Set alter Handtücher bereithalten.
- **Dunkle und helle Handtücher getrennt** waschen, damit nichts abfärbt.

## Kosmetik und Physio: Öle, Cremes und Wachs

Massageöle, Cremes und Wachsreste setzen sich in den Fasern fest. Wird das Öl nicht vollständig ausgewaschen, wird es mit der Zeit ranzig, und die Handtücher riechen auch frisch gewaschen.

- **Bei 60 °C waschen** und Waschmittel ausreichend dosieren. Öl braucht genug Waschkraft.
- **Nicht überladen.** Die Wäsche muss sich in der Trommel bewegen können, damit das Wasser das Öl löst.
- **Bei Bedarf zweimal waschen**, wenn die Handtücher nach dem ersten Waschgang noch ölig riechen.

## Wichtig: Öl und Trockner

Textilien mit Öl- oder Fettresten können sich nach dem Trocknen **selbst entzünden**, wenn sie noch warm dicht aufeinander liegen. Die Restwärme setzt eine chemische Reaktion im Öl in Gang. So gehen Sie sicher:

1. **Gründlich waschen**, bis kein Öl mehr zu riechen oder zu fühlen ist.
2. **Die Kühlphase des Trockners nutzen** und den Trockner nicht vorzeitig stoppen.
3. **Nach dem Trocknen ausbreiten** und abkühlen lassen, bevor Sie die Handtücher stapeln oder in Säcke packen.

## Hygiene: Pro Kunde ein frisches Handtuch

Handtücher und Liegenbezüge werden nach jedem Kunden gewechselt und bei 60 °C gewaschen. Was in Ihrem Betrieb genau gilt, steht in Ihrem Hygieneplan. Wäsche aus dem Behandlungsbereich bewahren Sie bis zum Waschen in einem geschlossenen Wäschesack auf, getrennt von sauberer Wäsche.

## Selbst waschen im SB-Waschsalon

Waschmaschine und Trockner im Salon brauchen Platz und laufen oft den ganzen Tag. Viele Betriebe waschen deshalb gesammelt im Waschsalon:

- **15-kg-Maschinen** für die Handtücher mehrerer Tage in einem Gang.
- **Mehrere Trockner gleichzeitig**, damit die Wäsche schnell wieder einsatzbereit ist.
- **Täglich 6 bis 24 Uhr**, also auch nach Feierabend.
- **Waschmittel und Weißspüler inklusive.**

Waschbar gibt es in [Ludwigshafen](/ludwigshafen) und [Heidelberg](/heidelberg). Mit der [Waschbar Firmenkarte](/firmenkarte) bezahlt Ihr Team mit der Karte Ihres Betriebs. Das Angebot richtet sich nach Ihrer Wäschemenge: [Angebot anfragen](/firmenkarte#anfrage). Allgemeine Tipps für Handtücher finden Sie im Ratgeber [Handtücher waschen: Wie oft, wie heiß](/ratgeber/handtuecher-waschen-wie-oft-temperatur).

## Häufige Fragen zu Handtüchern im Salon

{{FAQ}}

## Fazit

Dunkle, farbechte Handtücher beim Friseur, gründliches Waschen bei 60 °C gegen Öle und Cremes und nach dem Trocknen abkühlen lassen: So bleiben Handtücher hygienisch, riechen frisch und halten länger.`,
  faqs: [
    {
      q: "Bei wie viel Grad wäscht man Friseurhandtücher?",
      a: "Friseurhandtücher wäscht man bei 60 °C. Dunkle und helle Handtücher getrennt waschen, frische Haarfarbe vorher mit kaltem Wasser ausspülen.",
    },
    {
      q: "Warum riechen Handtücher aus der Massage nach dem Waschen ranzig?",
      a: "Dann ist Massageöl in den Fasern geblieben und oxidiert. Bei 60 °C mit ausreichend Waschmittel waschen, die Maschine nicht überladen und bei Bedarf einen zweiten Waschgang starten.",
    },
    {
      q: "Können ölige Handtücher im Trockner Feuer fangen?",
      a: "Ja, Textilien mit Ölresten können sich nach dem Trocknen selbst entzünden, wenn sie warm aufeinander liegen. Deshalb gründlich waschen, die Kühlphase des Trockners abwarten und die Wäsche zum Abkühlen ausbreiten.",
    },
    {
      q: "Welche Handtuchfarbe ist für Friseure am besten?",
      a: "Dunkle, farbechte Handtücher in Schwarz oder Anthrazit. Färbeflecken fallen darauf kaum auf. Für Blondierungen ein eigenes Set alter Handtücher nutzen, weil Bleiche helle Flecken hinterlässt.",
    },
    {
      q: "Gibt es bei Waschbar ein Angebot für Salons und Praxen?",
      a: "Ja, die Waschbar Firmenkarte. Ihr Team wäscht in Ludwigshafen oder Heidelberg und bezahlt mit der Karte Ihres Betriebs. Den Preis gibt es als persönliches Angebot nach Ihrer Wäschemenge.",
    },
  ],
});

// ---------------------------------------------------------------------------
// 30 Dec 2026: Matratzenschoner & Topper waschen
// ---------------------------------------------------------------------------

const matratzenschoner = build({
  slug: "matratzenschoner-topper-waschen",
  title: "Matratzenschoner & Topper waschen: Temperatur, Trockner und die richtige Maschine",
  titleTag: "Matratzenschoner waschen: Grad, Trockner & große Maschine",
  metaDescription:
    "Matratzenschoner waschen: Temperatur je Material, Trockner-Regeln und wie oft. Große Schoner und Topper-Bezüge passen in die 15-kg-Maschine bei Waschbar.",
  category: "Waschsalon-Ratgeber",
  date: "2026-12-30",
  primaryKeyword: "matratzenschoner waschen",
  secondaryKeywords: [
    "topper waschen",
    "topper bezug waschen",
    "matratzenschoner waschen wie oft",
    "matratzenschoner trockner",
    "molton waschen",
    "matratzenauflage waschen",
    "matratzenschoner temperatur",
    "topper bezug trockner",
  ],
  intent: "informational",
  heroImage: "/images/waschbar-use-bedding-generated.webp",
  heroImageAlt: "Weiße Bettdecke, Kissen und Handtücher vor Waschmaschinen",
  bodyImage: "/images/waschbar-faq-dryers-real.webp",
  bodyImageAlt: "Trocknerwand mit DRY-Schriftzug im Waschbar Waschsalon",
  body: `Der **Matratzenschoner** ist die Schicht, an die kaum jemand denkt. Dabei liegt er jede Nacht zwischen dir und der Matratze und sammelt Schweiß, Hautschuppen und Staub. Die meisten Schoner dürfen in die Waschmaschine. Die Temperatur hängt vom Material ab, und große Größen brauchen Platz in der Trommel.

In diesem Ratgeber erfährst du, bei wie viel Grad du einen Matratzenschoner wäschst, wie oft das sinnvoll ist, ob er in den Trockner darf und was beim Topper gilt. Meist wäschst du dort nur den Bezug. Große Schoner und dicke Topperbezüge passen in die 15-kg-Maschine bei Waschbar.

## Pflegeetikett zuerst: Welcher Matratzenschoner liegt bei dir?

Bevor du den Schoner in die Trommel legst, lies das Pflegeetikett. Dort stehen die Höchsttemperatur, ob der Trockner erlaubt ist und ob du bleichen darfst. **Das Pflegeetikett hat immer Vorrang.** Fehlt es, wäschst du vorsichtig bei 40 Grad und lässt den Schoner an der Luft trocknen.

Typische Arten:

- **Molton:** eine dicke, flauschige Unterlage, oft aus Baumwolle. Sie nimmt viel Feuchtigkeit auf und braucht lange zum Trocknen.
- **Frottee und Baumwolle:** robust, ähnlich wie ein dickes Handtuch, oft mit Spanngummi.
- **Gesteppt:** eine dünne Wattierung zwischen zwei Stofflagen, meist mit Gummizug an den Ecken.
- **Wasserdicht mit Membran:** eine dünne PU-Schicht schützt die Matratze vor Nässe. Diese Schoner sind empfindlicher gegen Hitze und Weichspüler.
- **Noppen:** kleine Noppen auf der Unterseite halten den Schoner auf der Matratze. Die Noppen selbst sind kein Waschhindernis, das Etikett entscheidet.

Welche Temperatur grundsätzlich zu welchem Textil passt, steht im [Waschtemperatur-Guide](/ratgeber/waschtemperatur-30-40-60-grad-guide).

## Matratzenschoner waschen: Temperatur und Programm je Material

Die Temperatur richtet sich nach Stoff und Beschichtung. Diese Tabelle ist eine Orientierung. Steht auf dem Etikett etwas anderes, gilt das Etikett.

| Typ | Temperatur | Hinweise | Trockner |
|---|---|---|---|
| Baumwolle / Frottee | meist 60 °C | robust, wie ein dickes Handtuch | wenn Etikett erlaubt |
| Molton (Baumwolle) | 40–60 °C laut Etikett | dick, braucht lange zum Trocknen | niedrige Temperatur |
| Wasserdicht (PU-Membran) | meist max. 40 °C | kein Weichspüler, keine Chlorbleiche, nicht bügeln | niedrige Temperatur oder Luft |
| Kunstfaser / Mikrofaser | meist 40 °C | schonend schleudern | niedrige Temperatur |
| Bambus / Viskose | 30–40 °C | Schonprogramm | eher an der Luft |

Dosiere das Waschmittel sparsam. Bleibt Schaum zurück, starte einen extra Spülgang. Bei Membran-Schonern schleuderst du moderat.

Bei Waschbar sind **Waschmittel und Weißspüler inklusive**. Du musst nichts Eigenes mitbringen.

### Waschen ohne Weichspüler

Weichspüler legt einen Film auf die Fasern. Baumwolle und Frottee saugen dann schlechter. Bei Schonern mit wasserdichter Membran kann Weichspüler die Schicht angreifen. Lass ihn deshalb weg.

## Wie oft sollte man den Matratzenschoner waschen?

Als Faustregel gilt: **etwa alle 4 bis 8 Wochen**. Das reicht im normalen Alltag, wenn die Bettwäsche regelmäßig gewechselt wird. Wie oft das bei Bezügen sinnvoll ist, steht im Ratgeber [Bettwäsche wechseln](/ratgeber/bettwaesche-wechseln-wie-oft-waschen).

Häufiger waschen solltest du, wenn:

- eine Hausstauballergie im Haushalt eine Rolle spielt
- du nachts stark schwitzt
- ein Haustier mit im Bett schläft
- Babys oder kleine Kinder im Bett sind
- etwas verschüttet wurde oder ein Missgeschick passiert ist

Nach Flecken und Unfällen wäschst du den Schoner sofort. Tipps zur Pflege von Babytextilien findest du unter [Babykleidung waschen](/ratgeber/babywaesche-kinderkleidung-waschen).

In einer Ferienwohnung wäschst du den Schoner nach jedem Gästewechsel, zusammen mit der Bettwäsche. Wie du die Wäsche dort organisierst, erklärt der Ratgeber [Ferienwohnung & Monteurzimmer](/ratgeber/ferienwohnung-monteurzimmer-waesche-organisieren). Für Betriebe mit mehreren Wohnungen gibt es die [Firmenkarte](/firmenkarte).

Die Hinweise hier sind allgemeine Pflegehinweise, keine medizinischen Aussagen. Bei gesundheitlichen Fragen hilft eine Ärztin oder ein Arzt weiter.

## Topper waschen: Meist nur der Bezug darf in die Maschine

Ein Topper ist die dickere Auflage auf der Matratze. Oft hat er einen **abnehmbaren Bezug** und einen Kern aus Schaum, Visco (Memory), Gel oder Latex. Diese beiden Teile pflegst du getrennt.

Der Bezug ist meist waschbar, oft bei 60 Grad, wenn das Etikett das erlaubt. Nimm keinen Weichspüler und schleudere moderat. Reißverschlüsse schließt du vorher, damit nichts am Stoff hakt.

Der Kern gehört **nicht** in die Waschmaschine. Schaum, Visco, Gel und Latex saugen sich voll und trocknen innen kaum. Lüfte den Kern an einem gut belüfteten Ort, ohne pralle Sonne.

Zieh den Bezug erst wieder auf, wenn er **komplett trocken** ist. Große oder dicke Bezüge ab etwa 140 cm Breite füllen eine Haushaltsmaschine nass schnell aus. Dann wird der Bezug nicht richtig gespült. Genau darum geht es im nächsten Abschnitt.

## Große Matratzenschoner und Topperbezüge: Wenn die eigene Maschine zu klein ist

Bei großen Schonern zählt das **Volumen**, nicht das Gewicht. Ein Schoner für 140×200 oder 180×200 cm ist leicht, braucht in der Trommel aber Platz zum Mitdrehen. Liegt er zusammengepresst, erreicht das Wasser nicht alle Stellen. Der Schoner wird schlecht gespült, und die Trommel kann beim Schleudern aus dem Gleichgewicht geraten.

In der 7-kg-Trommel kann ein kleinerer Schoner passen, wenn oben eine Handbreit Platz bleibt. Große oder dicke Schoner, oder ein Schoner plus Bettwäsche, gehören in die **15-kg-Trommel**. Dort kann sich das Teil bewegen, und Waschmittelreste gehen besser raus.

Wie du die Beladung einschätzt, steht im Ratgeber [Wie viel Wäsche passt in 7 kg / 15 kg?](/ratgeber/wie-viel-waesche-passt-in-7-kg-15-kg-trommel). Für Decken und Kissen gilt dasselbe Platzproblem, erklärt unter [Bettdecke & Kissen waschen](/ratgeber/bettdecke-kissen-waschen-grosse-waschmaschine). Bei Waschbar kostet die 7-kg-Maschine ab 4,50 € pro Waschgang, die 15-kg-Maschine ab 9,00 € pro Waschgang.

**Große Teile?** Bei Waschbar in [Heidelberg](/heidelberg) und [Ludwigshafen](/ludwigshafen) wäschst du selbst in der 15-kg-Maschine und trocknest direkt vor Ort. Täglich 06:00–24:00 Uhr, ohne Termin.

## Matratzenschoner trocknen: Trockner oder Luft?

In den Trockner darf der Schoner nur, wenn das Etikett es erlaubt. Dann trocknest du bei **niedriger Temperatur**. Hohe Hitze kann Gummizüge ausleiern und eine Membran beschädigen. Welche Symbole was bedeuten, erklärt der Ratgeber [Was darf in den Trockner?](/ratgeber/trockner-was-darf-rein-pflegesymbole).

Dicker Molton trocknet auf dem Ständer langsam. Im Winter bleibt die Wohnung oft länger feucht, wenn große Teile drinnen hängen. Mehr dazu unter [Wäsche trocknen im Winter](/ratgeber/waesche-trocknen-wohnung-schimmel-winter). Im Trockner vor Ort nimmst du den Schoner trocken wieder mit. Der Trockner kostet 2,00 € pro 10 Minuten, meist reichen 20–30 Minuten.

Zieh den Schoner **nie feucht** wieder auf. Restfeuchte zwischen Schoner und Matratze trocknet schlecht und begünstigt Schimmel. Lieber einmal länger trocknen als das Bett zu früh beziehen.

## Schritt für Schritt: Matratzenschoner waschen

1. **Pflegeetikett lesen.** Temperatur, Trockner und Bleiche stehen dort. Das Etikett hat Vorrang.
2. **Flecken vorbehandeln.** Blut mit kaltem Wasser auswaschen. Weitere Fleckenarten stehen unter [Flecken entfernen](/ratgeber/flecken-entfernen-hausmittel-vor-waschgang).
3. **Locker falten, Gummizüge nach innen, Trommel nicht überladen.** Der Schoner muss sich bewegen können.
4. **Temperatur und Programm nach Material wählen, kein Weichspüler.** Bei Membran schonend schleudern.
5. **Trocknen lassen, bis er vollständig trocken ist.** Trockner nur laut Etikett, sonst an der Luft.
6. **Erst dann wieder aufziehen.** So bleibt keine Feuchtigkeit auf der Matratze.

## Typische Fehler

- **Zu heiß bei Membran-Schonern.** Über 40 Grad kann die wasserdichte Schicht Schaden nehmen, wenn das Etikett nichts anderes sagt.
- **Weichspüler.** Er mindert die Saugfähigkeit und kann die Membran angreifen.
- **Hohe Trocknerhitze.** Gummi und Beschichtung leiden, der Schoner sitzt danach schlechter.
- **Trommel überladen.** Der große Schoner wird nicht gespült und die Maschine läuft unruhig.
- **Feucht wieder aufziehen.** Zwischen Schoner und Matratze bleibt Nässe stehen.
- **Schaumkern vom Topper waschen.** Schaum, Visco, Gel und Latex gehören nicht in die Maschine.

## Wo du Matratzenschoner und Topper in Heidelberg und Ludwigshafen wäschst

Waschbar ist ein Selbstbedienungs-Waschsalon. Du wäschst und trocknest selbst, ohne Termin.

- **Waschbar Heidelberg**, Rohrbacher Str. 83-85, 69115 Heidelberg
- **Waschbar Ludwigshafen**, Prinzregentenstraße 60, 67063 Ludwigshafen am Rhein

Beide Standorte sind täglich von 06:00 bis 24:00 Uhr geöffnet, auch an Sonn- und Feiertagen. Du brauchst keinen Termin. Die 15-kg-Maschine gibt großen Schonern und Topperbezügen Platz, Trockner stehen direkt daneben. Waschmittel und Weißspüler sind inklusive.

Mit der **Mitgliedskarte** sparst du 10 % auf jeden Einkauf. Zeitlich begrenzt gibt es 6,50 € Startguthaben beim Kauf der Karte. Du kaufst sie im Waschsalon, und sie gilt in Heidelberg und in Ludwigshafen. Alle Infos stehen auf der Seite zur [Mitgliedskarte](/rabattkarte).

Wenn du zum ersten Mal kommst, erklärt der Ratgeber [SB-Waschsalon: Der erste Besuch](/ratgeber/sb-waschsalon-erster-besuch-ablauf) den Ablauf.

**Route planen:** [Waschbar Heidelberg](/heidelberg) und [Waschbar Ludwigshafen](/ludwigshafen). Die Mitgliedskarte findest du auf der Seite zur [Rabattkarte](/rabattkarte).

## Häufige Fragen zum Matratzenschoner und Topper

{{FAQ}}

## Fazit

Lies zuerst das Pflegeetikett, wähle die Temperatur nach dem Material und lass den Schoner vollständig trocknen, bevor er zurück aufs Bett kommt. Große Schoner und dicke Topperbezüge brauchen die große Trommel. Bei Waschbar wäschst du selbst in [Heidelberg](/heidelberg) und [Ludwigshafen](/ludwigshafen). Mit der [Mitgliedskarte](/rabattkarte) sparst du 10 % auf jeden Einkauf.`,
  howto: {
    name: "Matratzenschoner waschen",
    steps: [
      {
        name: "Pflegeetikett lesen",
        text: "Temperatur, Trockner und Bleiche stehen dort. Das Etikett hat Vorrang.",
      },
      {
        name: "Flecken vorbehandeln",
        text: "Blut mit kaltem Wasser auswaschen. Weitere Fleckenarten stehen unter Flecken entfernen.",
      },
      {
        name: "Locker falten",
        text: "Locker falten, Gummizüge nach innen, Trommel nicht überladen. Der Schoner muss sich bewegen können.",
      },
      {
        name: "Temperatur und Programm wählen",
        text: "Temperatur und Programm nach Material wählen, kein Weichspüler. Bei Membran schonend schleudern.",
      },
      {
        name: "Vollständig trocknen",
        text: "Trocknen lassen, bis er vollständig trocken ist. Trockner nur laut Etikett, sonst an der Luft.",
      },
      {
        name: "Erst dann wieder aufziehen",
        text: "Erst dann wieder aufziehen. So bleibt keine Feuchtigkeit auf der Matratze.",
      },
    ],
  },
  faqs: [
    {
      q: "Bei wie viel Grad wäscht man einen Matratzenschoner?",
      a: "Das hängt vom Material ab. Baumwolle, Frottee und Baumwoll-Molton wäschst du meist bei 60 Grad. Schoner mit wasserdichter Membran und Kunstfaser meist bei höchstens 40 Grad, Bambus und Viskose oft bei 30 bis 40 Grad im Schonprogramm. Das Pflegeetikett hat immer Vorrang. Weichspüler lässt du weg.",
    },
    {
      q: "Wie oft sollte man einen Matratzenschoner waschen?",
      a: "Als Faustregel alle 4 bis 8 Wochen. Häufiger bei Hausstauballergie, starkem Schwitzen, Haustieren im Bett sowie bei Babys und kleinen Kindern. Nach verschütteten Getränken oder Missgeschicken wäschst du den Schoner sofort. In der Ferienwohnung gehört er nach jedem Gästewechsel in die Wäsche, zusammen mit der Bettwäsche.",
    },
    {
      q: "Darf ein Matratzenschoner in den Trockner?",
      a: "Nur wenn das Pflegeetikett den Trockner erlaubt, dann bei niedriger Temperatur. Hohe Hitze kann Gummizüge und eine Membran beschädigen. Dicker Molton trocknet an der Luft langsam. Zieh den Schoner erst wieder auf, wenn er komplett trocken ist, sonst bleibt Feuchtigkeit zwischen Schoner und Matratze.",
    },
    {
      q: "Kann man einen Topper in der Waschmaschine waschen?",
      a: "Meist nur den abnehmbaren Bezug, oft bei 60 Grad, wenn das Etikett das erlaubt. Ohne Weichspüler und mit moderatem Schleudern. Kerne aus Schaum, Visco, Gel oder Latex gehören nicht in die Maschine. Lüfte sie an einem gut belüfteten Ort. Den Bezug ziehst du erst wieder auf, wenn er vollständig trocken ist.",
    },
    {
      q: "Darf ich Weichspüler für den Matratzenschoner verwenden?",
      a: "Besser nicht. Weichspüler legt einen Film auf die Fasern, und Baumwolle oder Frottee saugen dann schlechter. Bei Schonern mit wasserdichter Membran kann Weichspüler die Schutzschicht angreifen. Wasche den Schoner deshalb ohne Weichspüler und dosiere das Waschmittel sparsam. Ein extra Spülgang hilft, wenn Rückstände bleiben.",
    },
    {
      q: "Wo kann ich einen großen Matratzenschoner in Heidelberg oder Ludwigshafen waschen?",
      a: "Bei Waschbar, einem Selbstbedienungs-Waschsalon: Du wäschst und trocknest selbst. In Heidelberg an der Rohrbacher Str. 83-85 und in Ludwigshafen an der Prinzregentenstraße 60. Große Schoner passen in die 15-kg-Maschine. Beide Standorte sind täglich von 06:00 bis 24:00 Uhr geöffnet, ohne Termin.",
    },
  ],
});

// Newest first on the Ratgeber index.
export const decemberPosts: BlogPost[] = [
  matratzenschoner,
  waescherei,
  preise,
  ferienwohnung,
  gastronomie,
  salon,
];
