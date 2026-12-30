import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { GoogleLogo } from "../components/GoogleLogo";
import { Icon } from "../components/Icon";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import {
  buildLocalBusinessJsonLd,
  contactInfo,
  locations,
} from "../data/site-data";
import { absoluteUrl } from "../seo";
import { LiveOpenBadge } from "./LiveOpenBadge";
import { StickyRouteBar } from "./StickyRouteBar";
import styles from "./page.module.css";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Waschsalon Ludwigshafen: SB, täglich 6–24 Uhr | Waschbar",
  description:
    "SB-Waschsalon in Ludwigshafen, Prinzregentenstraße 60: waschen ab 4,50 €, 15-kg-Maschinen für Bettdecken, Waschmittel gratis. Täglich 6–24 Uhr, ohne Termin.",
  alternates: {
    canonical: "/ludwigshafen",
  },
  openGraph: {
    title: "Waschsalon Ludwigshafen | Waschbar",
    description:
      "SB Waschsalon in Ludwigshafen am Rhein, Prinzregentenstraße 60. Waschmittel gratis, große 15-kg-Maschinen, täglich 06–24 Uhr geöffnet.",
    images: ["/images/ludwigshafen/waschbar-ludwigshafen-hero-ai-wide.webp"],
    type: "website",
    url: absoluteUrl("/ludwigshafen"),
    locale: "de_DE",
    siteName: "Waschbar",
  },
};

const location = locations.find((entry) => entry.slug === "ludwigshafen")!;
const otherLocation = locations.find((entry) => entry.slug === "heidelberg")!;

// Google rating as shown on the Maps listing. Update by hand when it changes.
const googleRating = { value: "4,8", count: 51 };

// Real photos of the Ludwigshafen store (client assets, September 2026).
const photo = (name: string) => `/images/ludwigshafen/waschbar-ludwigshafen-${name}.webp`;

// Prices as shown on the store's payment terminal: 30–60° without pre-wash is the base price,
// 90°, pre-wash and wool cost more (7 kg: 5,00 €, 15 kg: 10,00 €), hence "ab".
type PriceItem = {
  size: string;
  name: string;
  price: string;
  from?: boolean;
  unit: string;
  note: string;
  featured?: boolean;
  program?: { src: string; alt: string; side: "left" | "right" };
};

const prices: PriceItem[] = [
  {
    size: "7 kg",
    name: "Waschmaschine",
    price: "4,50",
    from: true,
    unit: "pro Waschgang",
    note: "Alltagswäsche, Handtücher, Sportsachen",
    program: {
      src: "/images/waschbar-program-7kg-cropped.webp",
      alt: "Programmauswahl am Kassenautomaten für die 7-kg-Maschine: 30–60° ohne Vorwäsche 4,50 €, 90°, mit Vorwäsche oder Wolle 5,00 €, Spülen/Schleudern 1,00 €",
      side: "right",
    },
  },
  {
    size: "15 kg",
    name: "Waschmaschine XXL",
    price: "9,00",
    from: true,
    unit: "pro Waschgang",
    note: "Bettdecken, Kissen, die ganze Wochenwäsche",
    featured: true,
    program: {
      src: "/images/waschbar-program-15kg-cropped.webp",
      alt: "Programmauswahl am Kassenautomaten für die 15-kg-Maschine: 30–60° ohne Vorwäsche 9,00 €, 90°, mit Vorwäsche oder Wolle 10,00 €, Spülen/Schleudern 2,00 €",
      side: "left",
    },
  },
  { size: "Trockner", name: "Trocknen", price: "2,00", unit: "pro 10 Minuten", note: "Meist in 20–30 Minuten trocken" },
];

// Step photos: AI renders (Codex image generation, 5 Dec 2026) using the real Ludwigshafen photos as reference.
const steps = [
  {
    title: "Maschine wählen",
    copy: "Am Kassenautomaten siehst du, welche Maschine frei ist. Auswählen, bezahlen, fertig.",
    image: photo("step-1-terminal"),
    alt: "Hand tippt auf den Bildschirm des Kassenautomaten an der Holzwand",
  },
  {
    title: "Waschmittel gratis dazu",
    copy: "Waschmittel und Weißspüler sind inklusive. Am Kassenautomaten mit auswählen, dann gibt die Ausgabe sie frei.",
    image: photo("step-2-loading"),
    alt: "Handtücher werden in eine Waschmaschine mit orangem Türring geladen",
  },
  {
    title: "Waschen & trocknen",
    copy: "Ab 29 Minuten ist die Wäsche sauber. Direkt in den Trockner und trocken nach Hause.",
    image: photo("step-3-done"),
    alt: "Frisch getrocknete, gefaltete Handtücher vor der Trocknerwand",
  },
];

const washables = [
  { title: "Bettdecken & Kissen", copy: "Die 15-kg-Trommel hat Platz für Decke und Kissen.", image: "/images/waschbar-use-bedding-mobile-blue.webp" },
  { title: "Die Wochenwäsche", copy: "Mehrere Maschinen gleichzeitig, in rund einer Stunde fertig.", image: "/images/waschbar-use-students-mobile-blue.webp" },
  { title: "Tierdecken", copy: "Eigene Pet Station für Tierhaare und Hundebetten.", image: "/images/waschbar-use-pets-mobile-blue.webp" },
  { title: "Putzlappen & Mopps", copy: "Eigene Cleaning Station für Mopps und Putztücher.", image: "/images/waschbar-use-cleaning-mobile-blue.webp" },
];

// No photo here repeats one from the steps or the visit section.
const gallery = [
  { src: photo("interior-wash-dry"), alt: "Wash- und Dry-Wand mit Waschmaschinen und Trocknern bei Waschbar Ludwigshafen" },
  { src: photo("seating"), alt: "Sitzbank am Schaufenster zur Prinzregentenstraße" },
  { src: photo("dryers"), alt: "Trocknerbereich mit Falttisch" },
  { src: photo("entrance"), alt: "Eingang von Waschbar Ludwigshafen" },
  { src: photo("storefront-wide"), alt: "Schaufenster von Waschbar Ludwigshafen mit Preisen ab 2 €" },
];

// Short guides that link to the full Ratgeber articles (internal links for SEO).
const tips = [
  {
    title: "Bettdecke waschen in Ludwigshafen",
    copy: [
      "Eine Bettdecke braucht Platz in der Trommel, damit sie gründlich sauber wird und die Füllung nicht verklumpt. In der heimischen Maschine fehlt dieser Platz meistens.",
      "Die 15-kg-Waschmaschinen bei Waschbar Ludwigshafen sind genau dafür gedacht. Achte auf das Pflegeetikett, wasche mit wenig Waschmittel und trockne die Decke direkt vor Ort, damit sie wieder schön locker wird.",
    ],
    href: "/ratgeber/bettdecke-kissen-waschen-grosse-waschmaschine",
    link: "Bettdecke & Kissen richtig waschen",
  },
  {
    title: "Matratzenschoner und Topper waschen",
    copy: [
      "Große Matratzenschoner und Topperbezüge füllen die Maschine zuhause oft randvoll. Dann wird der Stoff nicht richtig gespült und trocknet in der Wohnung nur langsam.",
      "Bei Waschbar Ludwigshafen wäschst du solche Teile selbst in der 15-kg-Maschine und trocknest sie vor Ort. Temperatur und Trockner richtest du nach dem Pflegeetikett.",
    ],
    href: "/ratgeber/matratzenschoner-topper-waschen",
    link: "Matratzenschoner & Topper waschen",
  },
  {
    title: "Waschsalon oder eigene Waschmaschine?",
    copy: [
      "Eine eigene Waschmaschine kostet Anschaffung, Strom, Wasser, Waschmittel und Platz in der Wohnung. Wer wenig wäscht oder keinen Anschluss hat, fährt im Waschsalon oft günstiger.",
      "Im SB-Waschsalon zahlst du nur pro Waschgang, Waschmittel ist inklusive und große Mengen erledigst du in einem Besuch statt an mehreren Abenden.",
    ],
    href: "/ratgeber/waschsalon-oder-eigene-waschmaschine-kosten",
    link: "Zum Kostenvergleich",
  },
  {
    title: "Hundedecke und Tierbett waschen",
    copy: [
      "Tierhaare und Gerüche gehören nicht in die Maschine, in der danach deine Kleidung läuft. Deshalb gibt es bei Waschbar Ludwigshafen eine eigene Pet Station.",
      "Schüttle Decken und Kissen vorher gut aus, damit grobe Haare draußen bleiben, und wasche sie so warm, wie das Etikett erlaubt. Danach trocknet alles direkt im Trockner.",
    ],
    href: "/ratgeber/hundedecke-tierdecke-waschen",
    link: "Tierdecken richtig waschen",
  },
  {
    title: "Babykleidung waschen",
    copy: [
      "Neue Babykleidung wäschst du vor dem ersten Tragen einmal, auch wenn sie frisch aus dem Laden kommt. Im Alltag reichen für Bodys und Strampler meist 40 Grad mit mildem Waschmittel.",
      "Mullwindeln und Spucktücher vertragen eher 60 Grad. Weichspüler und stark parfümierte Produkte lässt du weg.",
    ],
    href: "/ratgeber/babywaesche-kinderkleidung-waschen",
    link: "Babykleidung richtig waschen",
  },
  {
    title: "Arbeitskleidung nach der Schicht",
    copy: [
      "Arbeitskleidung gehört nicht zur Alltagswäsche: Öl, Staub und Fett brauchen die passende Temperatur und eine eigene Ladung.",
      "Weil Waschbar Ludwigshafen bis 24 Uhr geöffnet hat, klappt das auch nach Feierabend. Warnschutz und Funktionsstoffe bitte ohne Weichspüler.",
    ],
    href: "/ratgeber/arbeitskleidung-waschen-monteure-handwerker",
    link: "Arbeitskleidung richtig waschen",
  },
  {
    title: "Wäsche trocknen ohne Schimmel",
    copy: [
      "Nasse Wäsche bringt beim Trocknen viel Feuchtigkeit in die Raumluft. Im Winter, wenn die Fenster meist zu sind, steigt damit das Risiko für Schimmel.",
      "Mit dem Trockner im Waschsalon ist die Wäsche meist in 20 bis 30 Minuten trocken und kommt gar nicht erst feucht nach Hause.",
    ],
    href: "/ratgeber/waesche-trocknen-wohnung-schimmel-winter",
    link: "Wäsche trocknen im Winter",
  },
];

const faqs = [
  {
    question: "Muss ich Waschmittel mitbringen?",
    answer:
      "Nein. Waschmittel und Weißspüler sind bei Waschbar Ludwigshafen kostenlos. Du wählst sie am Kassenautomaten mit aus.",
  },
  {
    question: "Wie sind die Öffnungszeiten?",
    answer: "Täglich von 06:00 bis 24:00 Uhr, auch an Sonn- und Feiertagen. Ein Termin ist nicht nötig.",
  },
  {
    question: "Was kostet Waschen und Trocknen?",
    answer:
      "Die 7-kg-Maschine kostet ab 4,50 € pro Waschgang, die 15-kg-Maschine ab 9,00 € (30–60° ohne Vorwäsche; 90°, Vorwäsche und Wolle kosten 5,00 € bzw. 10,00 €). Der Trockner kostet 2,00 € pro 10 Minuten. Mit der Mitgliedskarte sparst du 10 % auf jeden Einkauf.",
  },
  {
    question: "Passen Bettdecken in die Maschinen?",
    answer:
      "Ja. Die 15-kg-Trommel ist für Bettdecken, Kissen und große Wäschemengen gedacht. Danach kannst du direkt vor Ort trocknen.",
  },
  {
    question: "Kann ich Tierdecken waschen?",
    answer:
      "Ja, dafür gibt es die Pet Station. So kommen Tierhaare nicht in die Maschinen für die normale Wäsche. Für Wischmopps und Putztücher gibt es die Cleaning Station.",
  },
  {
    question: "Hat der Waschsalon in Ludwigshafen auch sonntags geöffnet?",
    answer:
      "Ja. Waschbar Ludwigshafen ist jeden Tag von 06:00 bis 24:00 Uhr geöffnet, auch sonntags und an Feiertagen. So kannst du auch dann waschen, wenn die Ruhezeiten im Haus die eigene Maschine verbieten.",
  },
  {
    question: "Ist Waschbar eine Wäscherei mit Abgabeservice?",
    answer:
      "Nein. Waschbar ist ein SB-Waschsalon: Du wäschst und trocknest deine Wäsche selbst an unseren Maschinen. Dafür geht es schnell, ohne Termin und ohne tagelanges Warten auf die Abholung.",
  },
  {
    question: "Wie lange dauert ein Waschgang?",
    answer:
      "Ein Waschgang dauert ab 29 Minuten. Im Trockner ist die Wäsche meist nach 20 bis 30 Minuten trocken. Mit Waschen und Trocknen bist du also in rund einer Stunde fertig.",
  },
  {
    question: "Wo genau ist der Waschsalon?",
    answer: `${location.address}. ${location.parkingCopy}`,
  },
  {
    question: "Gilt die Mitgliedskarte auch in Ludwigshafen?",
    answer:
      "Ja, die Waschbar Mitgliedskarte gilt in Ludwigshafen und Heidelberg. Du sparst 10 % auf jeden Einkauf. Zeitlich begrenzt bekommst du beim Kauf 6,50 € Startguthaben.",
  },
];

function JsonLd() {
  const business = buildLocalBusinessJsonLd(location);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Waschbar", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Waschsalon Ludwigshafen", item: absoluteUrl("/ludwigshafen") },
    ],
  };
  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <>
      {[business, breadcrumb, faqPage].map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

// AI render (Nano Banana Pro, 3 Dec 2026) based on the real Ludwigshafen interior photos.
// Wide version on desktop; a separate portrait render of the same scene on phones.
function HeroPicture() {
  const common = { alt: "Waschbar Ludwigshafen: Reihe von Waschmaschinen unter dem WASH-Schriftzug", sizes: "100vw" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: "/images/ludwigshafen/waschbar-ludwigshafen-hero-ai-wide.webp",
    width: 2400,
    height: 1339,
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: "/images/ludwigshafen/waschbar-ludwigshafen-hero-ai-tall.webp",
    width: 1024,
    height: 1536,
    preload: true,
  });

  return (
    <picture className={styles.heroPicture}>
      <source media="(min-width: 960px)" srcSet={desktop} />
      <source srcSet={mobile} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...rest} />
    </picture>
  );
}

function Stars({ size = 18 }: { size?: number }) {
  return (
    <span className={styles.stars} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" width={size} height={size}>
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.85L10 14.9l-5.25 2.75 1-5.85L1.5 7.7l5.9-.9z"
          />
        </svg>
      ))}
    </span>
  );
}

function SectionHead({
  kicker,
  title,
  light = false,
}: {
  kicker: string;
  title: React.ReactNode;
  light?: boolean;
}) {
  return (
    <header className={light ? styles.headLight : styles.head}>
      <p className={styles.headKicker}>{kicker}</p>
      <h2 className={styles.headTitle}>{title}</h2>
    </header>
  );
}

export default function LudwigshafenPage() {
  return (
    <>
      <JsonLd />
      <main className={`site-shell ${styles.page}`}>
        <SiteHeader />

        {/* Hero */}
        <section className={styles.hero}>
          <HeroPicture />

          <div className={styles.heroCopy}>
            <div className={styles.heroMain}>
              <LiveOpenBadge />
              <p className={styles.heroKicker}>SB Waschsalon · Prinzregentenstr. 60</p>
              <h1 className={styles.heroTitle}>Waschsalon Ludwigshafen</h1>
              <p className={styles.heroLead}>
                Bettdecken, Wochenwäsche, Tierdecken: in einer Stunde gewaschen und
                getrocknet. <strong>Waschmittel gratis</strong>, ohne Termin.
              </p>
            </div>

            <div className={styles.heroSide}>
              <a
                className={styles.ratingRow}
                href={location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GoogleLogo className={styles.ratingGoogle} />
                <Stars />
                <span>
                  <strong>{googleRating.value}</strong> bei Google · {googleRating.count} Bewertungen
                </span>
              </a>

              <div className={styles.heroActions} id="hero-actions">
                <a
                  className={styles.btnPrimary}
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="pin" /> Route planen
                </a>
                <a className={styles.btnGlass} href="#preise">
                  Preise ansehen
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Facts band: continues the navy of the hero */}
        <ul className={styles.facts} aria-label="Auf einen Blick">
          <li>
            <strong>06–24</strong>
            <span>Uhr geöffnet, jeden Tag</span>
          </li>
          <li>
            <strong>0 €</strong>
            <span>für Waschmittel &amp; Weißspüler</span>
          </li>
          <li>
            <strong>15 kg</strong>
            <span>XXL-Trommel für Bettdecken</span>
          </li>
          <li>
            <strong>29 Min.</strong>
            <span>bis die Wäsche sauber ist</span>
          </li>
        </ul>

        {/* Intro: the main SEO text, set as an editorial two-column block */}
        <section className={styles.intro} aria-labelledby="intro-title">
          <div className={styles.introHead}>
            <p className={styles.headKicker}>Waschsalon Ludwigshafen</p>
            <h2 id="intro-title" className={styles.introTitle}>
              Dein <span className={styles.nowrap}>SB-Waschsalon</span> mitten in Ludwigshafen am Rhein.
            </h2>
          </div>
          <div className={styles.introBody}>
            <p className={styles.introLead}>
              Waschbar Ludwigshafen ist ein moderner Selbstbedienungs-Waschsalon an der
              Prinzregentenstraße 60. Hier wäschst und trocknest du deine Wäsche selbst, an
              jedem Tag der Woche von 6 bis 24 Uhr, ohne Termin.
            </p>
            <p>
              Ob die Waschmaschine zuhause kaputt ist, die Bettdecke nicht in die Trommel passt
              oder sich nach einer langen Woche der Wäscheberg türmt: In unserem Waschsalon in
              Ludwigshafen stehen moderne Waschmaschinen mit 7 und 15 Kilogramm
              Fassungsvermögen und leistungsstarke Trockner bereit. Weil mehrere Maschinen
              gleichzeitig laufen, ist auch die Wäsche einer ganzen Familie in rund einer
              Stunde gewaschen und trocken.
            </p>
            <p>
              <strong>Waschmittel und Weißspüler sind im Preis enthalten</strong>, du bringst
              also nur deine Wäsche mit. Für Tierdecken gibt es eine eigene Pet Station, für
              Wischmopps und Putzlappen die Cleaning Station. So landen Hundehaare und Putzreste
              nie in den Maschinen für deine Kleidung.
            </p>
            <p className={styles.introNote}>
              Du suchst eine <strong>Wäscherei in Ludwigshafen</strong>? Waschbar ist ein
              SB-Waschsalon: Du wäschst selbst, schnell und günstig, statt deine Wäsche abzugeben
              und tagelang auf die Abholung zu warten.
            </p>
          </div>
        </section>

        {/* 01 Prices */}
        <section className={styles.block} id="preise">
          <div className={styles.headRow}>
            <SectionHead kicker="Preise" title={<>Was Waschen hier kostet.</>} />
            <p className={styles.headLead}>
              Im Waschsalon Ludwigshafen zahlst du nur, was du wirklich wäschst: kein Abo, keine
              Grundgebühr. Die Preise gelten pro Waschgang oder pro 10 Minuten Trocknen, und das
              Waschmittel ist immer schon dabei.
            </p>
          </div>
          <div className={styles.priceBoard}>
            {prices.map((item) => (
              <article
                key={item.size}
                className={item.featured ? styles.priceTileFeatured : styles.priceTile}
                tabIndex={item.program ? 0 : undefined}
              >
                <div className={styles.priceTop}>
                  <span className={styles.priceSize}>{item.size}</span>
                  {item.featured && <span className={styles.priceTag}>Für Bettdecken</span>}
                </div>
                <p className={styles.priceName}>{item.name}</p>
                <p className={styles.priceAmount}>
                  {item.from && <small>ab</small>}
                  {item.price}
                  <span>€</span>
                </p>
                <p className={styles.priceUnit}>{item.unit}</p>
                <p className={styles.priceNote}>{item.note}</p>

                {item.program && (
                  <>
                    {/* Desktop: the real terminal screen pops out of the tile on hover/focus */}
                    <figure
                      className={item.program.side === "left" ? styles.programPopLeft : styles.programPopRight}
                      aria-hidden="true"
                    >
                      <figcaption>
                        <span>So sieht&apos;s am Kassenautomaten aus</span>
                        <strong>{item.size} · alle Programme</strong>
                      </figcaption>
                      <div className={styles.programShot}>
                        <Image src={item.program.src} alt="" fill sizes="440px" />
                      </div>
                    </figure>

                    {/* Phones/touch: same screen, opened with a tap */}
                    <details className={styles.programMore}>
                      <summary>Alle Programme &amp; Preise</summary>
                      <div className={styles.programShotInline}>
                        <Image src={item.program.src} alt={item.program.alt} fill sizes="90vw" />
                      </div>
                    </details>
                  </>
                )}
              </article>
            ))}
          </div>
          <p className={styles.priceFoot}>
            <Icon name="drop" />
            <span>
              <strong>Waschmittel und Weißspüler sind immer inklusive.</strong> Mit der
              Mitgliedskarte zahlst du 10 % weniger.
            </span>
          </p>
        </section>

        {/* 02 First visit */}
        <section className={styles.blockTinted}>
          <div className={styles.headRow}>
            <SectionHead kicker="Dein erster Besuch" title={<>So einfach geht&apos;s.</>} />
            <p className={styles.headLead}>
              Noch nie im Waschsalon gewesen? Kein Problem. Der Ablauf bei Waschbar dauert keine
              Minute, und der Bildschirm am Kassenautomaten zeigt dir jedes Programm mit seinem
              Preis, bevor du bezahlst.
            </p>
          </div>
          <ol className={styles.stepGrid}>
            {steps.map((step, index) => (
              <li className={styles.stepCard} key={step.title}>
                <div className={styles.stepImage}>
                  <Image src={step.image} alt={step.alt} fill sizes="(min-width: 960px) 30vw, 85vw" />
                  <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Membership card */}
        <section className={styles.cardBand}>
          <div className={styles.cardBandInner}>
            <div className={styles.cardVisual}>
              <span className={styles.cardGhost} aria-hidden="true">
                10<span>%</span>
              </span>
              <div className={styles.cardImage}>
                <Image
                  src="/images/ludwigshafen/waschbar-mitgliedskarte-cutout.webp"
                  alt="Waschbar Mitgliedskarte"
                  width={1173}
                  height={783}
                  sizes="(min-width: 960px) 44vw, 90vw"
                />
              </div>
              <span className={styles.cardSticker} aria-hidden="true">
                <strong>−10 %</strong>
                <small>auf alles</small>
              </span>
            </div>
            <div className={styles.cardBandCopy}>
              <p className={styles.headKicker}>Mitgliedskarte</p>
              <h2>Mehr waschen. Weniger zahlen.</h2>
              <p>
                Mit der Waschbar Mitgliedskarte sparst du 10 % auf jeden Waschgang und jeden
                Trockner. Kaufen kannst du sie direkt im Waschsalon.
              </p>
              <div className={styles.cardBandRow}>
                <span className={styles.cardBandChip}>
                  <strong>+6,50 €</strong> Startguthaben geschenkt
                  <small>zeitlich begrenzt</small>
                </span>
                <Link className={styles.btnWhite} href="/rabattkarte">
                  <Icon name="card" /> Mehr zur Karte
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 04 What you can wash */}
        <section className={styles.block}>
          <div className={styles.headRow}>
            <SectionHead kicker="Was du hier wäschst" title={<>Alles, was zuhause nicht passt.</>} />
            <p className={styles.headLead}>
              Große Trommeln und eigene Stationen für Tier- und Putzwäsche: Im SB-Waschsalon in
              Ludwigshafen wäschst du auch das, wofür die Maschine zuhause zu klein ist oder zu
              schade wäre.
            </p>
          </div>
          <div className={styles.washGrid} role="list">
            {washables.map((item) => (
              <article className={styles.washCard} role="listitem" key={item.title}>
                <Image src={item.image} alt="" fill sizes="(min-width: 960px) 23vw, 72vw" />
                <div className={styles.washCaption}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05 Location */}
        <section className={styles.visit} id="anfahrt">
          <div className={styles.visitPhoto}>
            <Image
              src={photo("storefront-ai")}
              alt="Eingang von Waschbar Ludwigshafen an der Prinzregentenstraße 60 mit beleuchtetem Schild am Abend"
              fill
              sizes="(min-width: 960px) 50vw, 100vw"
            />
          </div>
          <div className={styles.visitPanel}>
            <p className={styles.headKicker}>Anfahrt</p>
            <h2 className={styles.visitAddress}>
              Prinzregenten&shy;straße 60
              <span>67063 Ludwigshafen am Rhein</span>
            </h2>
            <p className={styles.visitText}>
              Unser Waschsalon liegt an der Prinzregentenstraße in Ludwigshafen am Rhein und ist
              aus der Innenstadt, dem Hemshof und Friesenheim schnell erreicht. Auch aus Mannheim
              ist es nur ein kurzer Weg über den Rhein. Plane die Route am besten vorher in
              Google Maps, vor allem mit großer Wäsche im Auto.
            </p>
            <dl className={styles.visitList}>
              <div>
                <dt>Geöffnet</dt>
                <dd>Täglich 06:00 – 24:00 Uhr, auch sonn- und feiertags</dd>
              </div>
              <div>
                <dt>Telefon</dt>
                <dd>
                  <a href={`tel:${contactInfo.phoneHref}`}>{contactInfo.phone}</a>
                </dd>
              </div>
              <div>
                <dt>Parken</dt>
                <dd>Parkplätze in der Umgebung, für große Wäsche Route vorher prüfen.</dd>
              </div>
            </dl>
            <div className={styles.visitActions}>
              <a
                className={styles.btnPrimary}
                href={location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="pin" /> Route in Google Maps
              </a>
              <a className={styles.btnGlass} href={`tel:${contactInfo.phoneHref}`}>
                <Icon name="phone" /> Anrufen
              </a>
            </div>
          </div>
        </section>

        {/* 06 Reviews + photos */}
        <section className={styles.block}>
          <div className={styles.reviewHead}>
            <SectionHead kicker="Bewertungen & Eindrücke" title={<>Sauber. Modern. Gut bewertet.</>} />
            <a
              className={styles.scoreBox}
              href={location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GoogleLogo className={styles.scoreGoogle} />
              <strong>{googleRating.value}</strong>
              <span>
                <Stars size={20} />
                {googleRating.count} Bewertungen bei Google →
              </span>
            </a>
          </div>
          <div className={styles.gallery} role="list" aria-label="Fotos aus dem Waschsalon">
            {gallery.map((item, index) => (
              <div className={styles.galleryItem} data-index={index} role="listitem" key={item.src}>
                <Image src={item.src} alt={item.alt} fill sizes="(min-width: 960px) 25vw, 70vw" />
              </div>
            ))}
          </div>
        </section>

        {/* Business customers: navy sibling of the Mitgliedskarte band, card on the right */}
        <section className={styles.bizBand} id="firmenkunden" aria-labelledby="biz-title">
          <div className={styles.bizInner}>
            <div className={styles.bizCopy}>
              <p className={styles.headKicker}>Für Firmenkunden</p>
              <h2 id="biz-title">Eine Karte für die Wäsche Ihres Betriebs.</h2>
              <p>
                Ihr Team wäscht Handtücher, Bettwäsche und Arbeitskleidung selbst bei uns, täglich
                von 6 bis 24 Uhr, und bezahlt mit der Firmenkarte statt mit privatem Geld.
              </p>
              <p className={styles.bizFor}>
                Für Gastronomie, Hotels, Ferienwohnungen, Salons, Praxen und Handwerk.
              </p>
              <div className={styles.bizActions}>
                <Link className={styles.btnWhite} href="/firmenkarte">
                  <Icon name="card" /> Firmenkarte ansehen
                </Link>
                <Link className={styles.bizLink} href="/firmenkarte#anfrage">
                  Angebot anfragen
                </Link>
              </div>
            </div>
            <div className={styles.bizVisual}>
              <div className={styles.bizCard}>
                <Image
                  src="/images/firmenkarte/waschbar-firmenkarte-card.webp"
                  alt="Waschbar Firmenkarte für Unternehmen"
                  width={1559}
                  height={1064}
                  sizes="(min-width: 960px) 44vw, 90vw"
                />
              </div>
              <span className={styles.bizSticker} aria-hidden="true">
                Angebot
                <br />
                auf Anfrage
              </span>
            </div>
          </div>
        </section>

        {/* 07 Tips: text-rich guides with links into the Ratgeber */}
        <section className={styles.block} id="tipps">
          <div className={styles.headRow}>
            <SectionHead kicker="Tipps für deinen Waschtag" title={<>Besser waschen in Ludwigshafen.</>} />
            <p className={styles.headLead}>
              Kurz erklärt, was beim Waschen im Waschsalon wirklich hilft. Mehr Tipps findest du
              in unserem Ratgeber.
            </p>
          </div>
          <div className={styles.tipGrid}>
            {tips.map((tip) => (
              <article className={styles.tip} key={tip.title}>
                <h3>{tip.title}</h3>
                {tip.copy.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
                <Link href={tip.href}>{tip.link} →</Link>
              </article>
            ))}
          </div>
        </section>

        {/* 08 FAQ */}
        <section className={styles.blockTinted} id="faq">
          <div className={styles.faqLayout}>
            <SectionHead kicker="FAQ" title={<>Häufige Fragen zum Waschsalon Ludwigshafen.</>} />
            <div className={styles.faqList}>
              {faqs.map((faq) => (
                <details className={styles.faqItem} key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* More */}
        <nav className={styles.more} aria-label="Weiterlesen">
          <Link href={otherLocation.href}>
            <small>Zweiter Standort</small>
            <strong>Waschsalon Heidelberg</strong>
            <span>{otherLocation.street} →</span>
          </Link>
          <Link href="/ratgeber/waschsalon-ludwigshafen-familien-pendler">
            <small>Ratgeber</small>
            <strong>Waschsalon für Familien &amp; Pendler</strong>
            <span>Weiterlesen →</span>
          </Link>
          <Link href="/ratgeber/waschsalon-oder-eigene-waschmaschine-kosten">
            <small>Ratgeber</small>
            <strong>Waschsalon oder eigene Maschine?</strong>
            <span>Kostenvergleich →</span>
          </Link>
        </nav>

        <StickyRouteBar
          targetId="hero-actions"
          mapsHref={location.mapsUrl}
          phoneHref={`tel:${contactInfo.phoneHref}`}
        />

        <SiteFooter />
      </main>
    </>
  );
}
