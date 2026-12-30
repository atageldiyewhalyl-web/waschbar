import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Icon } from "../components/Icon";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import {
  buildLocalBusinessJsonLd,
  contactInfo,
  locations,
} from "../data/site-data";
import { absoluteUrl } from "../seo";
// Same layout system as the Ludwigshafen page (Dec 2026 redesign): shared CSS module and client widgets.
import { LiveOpenBadge } from "../ludwigshafen/LiveOpenBadge";
import { StickyRouteBar } from "../ludwigshafen/StickyRouteBar";
import styles from "../ludwigshafen/page.module.css";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Waschsalon Heidelberg: SB, täglich 6–24 Uhr | Waschbar",
  description:
    "SB-Waschsalon Heidelberg, Rohrbacher Str. 83-85: waschen ab 4,50 €, 15-kg-Maschinen für Bettdecken & WG-Wäsche, Waschmittel gratis. Täglich 6–24 Uhr, ohne Termin.",
  alternates: {
    canonical: "/heidelberg",
  },
  openGraph: {
    title: "Waschsalon Heidelberg | Waschbar",
    description:
      "SB Waschsalon in Heidelberg, Rohrbacher Str. 83-85. Waschmittel gratis, große 15-kg-Maschinen, täglich 06–24 Uhr geöffnet.",
    images: ["/images/waschbar-faq-entrance-real.webp"],
    type: "website",
    url: absoluteUrl("/heidelberg"),
    locale: "de_DE",
    siteName: "Waschbar",
  },
};

const location = locations.find((entry) => entry.slug === "heidelberg")!;
const otherLocation = locations.find((entry) => entry.slug === "ludwigshafen")!;

// Real photos of the Heidelberg store (client assets, August 2026).
const photo = (name: string) => `/images/waschbar-faq-${name}-real.webp`;

// Same machines and terminal prices as Ludwigshafen: 30–60° without pre-wash is the base price,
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
    note: "Bettdecken, Kissen, die Wäsche der ganzen WG",
    featured: true,
    program: {
      src: "/images/waschbar-program-15kg-cropped.webp",
      alt: "Programmauswahl am Kassenautomaten für die 15-kg-Maschine: 30–60° ohne Vorwäsche 9,00 €, 90°, mit Vorwäsche oder Wolle 10,00 €, Spülen/Schleudern 2,00 €",
      side: "left",
    },
  },
  { size: "Trockner", name: "Trocknen", price: "2,00", unit: "pro 10 Minuten", note: "Meist in 20–30 Minuten trocken" },
];

// Step illustrations: the AI renders made for Ludwigshafen (same terminal, machines and dryers in both stores).
const steps = [
  {
    title: "Maschine wählen",
    copy: "Am Kassenautomaten siehst du, welche Maschine frei ist. Auswählen, bezahlen, fertig.",
    image: "/images/ludwigshafen/waschbar-ludwigshafen-step-1-terminal.webp",
    alt: "Hand tippt auf den Bildschirm des Kassenautomaten an der Holzwand",
  },
  {
    title: "Waschmittel gratis dazu",
    copy: "Waschmittel und Weißspüler sind inklusive. Am Kassenautomaten mit auswählen, dann gibt die Ausgabe sie frei.",
    image: "/images/ludwigshafen/waschbar-ludwigshafen-step-2-loading.webp",
    alt: "Handtücher werden in eine Waschmaschine mit orangem Türring geladen",
  },
  {
    title: "Waschen & trocknen",
    copy: "Ab 29 Minuten ist die Wäsche sauber. Direkt in den Trockner und trocken nach Hause.",
    image: "/images/ludwigshafen/waschbar-ludwigshafen-step-3-done.webp",
    alt: "Frisch getrocknete, gefaltete Handtücher vor der Trocknerwand",
  },
];

const washables = [
  { title: "WG-Wäsche", copy: "Mehrere Maschinen gleichzeitig: die Wäsche der ganzen WG in rund einer Stunde.", image: "/images/waschbar-use-students-mobile-blue.webp" },
  { title: "Bettdecken & Kissen", copy: "Die 15-kg-Trommel hat Platz für Decke und Kissen.", image: "/images/waschbar-use-bedding-mobile-blue.webp" },
  { title: "Tierdecken", copy: "Eigene Pet Station für Tierhaare und Hundebetten.", image: "/images/waschbar-use-pets-mobile-blue.webp" },
  { title: "Putzlappen & Mopps", copy: "Eigene Cleaning Station für Mopps und Putztücher.", image: "/images/waschbar-use-cleaning-mobile-blue.webp" },
];

// Real Heidelberg photos only. The first one is shown large on desktop.
const gallery = [
  { src: photo("wash-wall"), alt: "Lange Reihe Waschmaschinen unter dem WASH-Schriftzug bei Waschbar Heidelberg" },
  { src: photo("machines"), alt: "Waschmaschinen mit Pet Station und Cleaning Station bei Waschbar Heidelberg" },
  { src: photo("dryers"), alt: "Trocknerwand mit DRY-Schriftzug bei Waschbar Heidelberg" },
  { src: "/images/waschbar-location-heidelberg-entry.webp", alt: "Holzlamellenwand mit Waschbar-Logo und Kassenautomat im Eingangsbereich" },
  { src: photo("storefront"), alt: "Eingang von Waschbar Heidelberg mit Leuchtschild an der Rohrbacher Straße" },
];

// Short guides that link to the full Ratgeber articles (internal links for SEO).
const tips = [
  {
    title: "WG-Wäsche ohne Streit",
    copy: [
      "Eine Maschine für vier Leute, ein Wäscheständer im Flur und ein Waschplan, an den sich keiner hält: In vielen Heidelberger WGs ist Wäsche ein Dauerthema.",
      "Im Waschsalon laufen mehrere Maschinen gleichzeitig. So wäscht die ganze WG an einem Abend, und jeder nimmt seine Sachen trocken wieder mit.",
    ],
    href: "/ratgeber/wg-waesche-organisieren-waschplan",
    link: "WG-Wäsche organisieren",
  },
  {
    title: "Wäsche trocknen ohne Schimmel",
    copy: [
      "Nasse Wäsche bringt beim Trocknen viel Feuchtigkeit in die Raumluft, und Feuchtigkeit ist der wichtigste Auslöser für Schimmel. In einer kleinen Studentenbude im Winter wird das schnell zum Problem.",
      "Mit dem Trockner im Waschsalon ist die Wäsche meist in 20 bis 30 Minuten trocken und kommt gar nicht erst feucht nach Hause.",
    ],
    href: "/ratgeber/waesche-trocknen-wohnung-schimmel-winter",
    link: "Wäsche trocknen im Winter",
  },
  {
    title: "Bettdecke waschen in Heidelberg",
    copy: [
      "Eine Bettdecke braucht Platz in der Trommel, damit sie gründlich sauber wird und die Füllung nicht verklumpt. In der Maschine zuhause fehlt dieser Platz meistens.",
      "Die 15-kg-Maschinen bei Waschbar Heidelberg sind dafür gedacht. Schonprogramm, Temperatur laut Etikett und danach direkt in den Trockner.",
    ],
    href: "/ratgeber/bettdecke-kissen-waschen-grosse-waschmaschine",
    link: "Bettdecke richtig waschen",
  },
  {
    title: "Matratzenschoner und Topper waschen",
    copy: [
      "Ein großer Matratzenschoner oder ein dicker Topperbezug braucht Platz in der Trommel. Sonst wird er schlecht gespült, und nass ist er zu sperrig für viele Haushaltsmaschinen.",
      "In der 15-kg-Maschine bei Waschbar Heidelberg hat das Teil Raum, danach trocknest du direkt vor Ort. Das Pflegeetikett sagt, bei wie viel Grad gewaschen wird.",
    ],
    href: "/ratgeber/matratzenschoner-topper-waschen",
    link: "Matratzenschoner richtig waschen",
  },
  {
    title: "Arbeitskleidung nach der Schicht",
    copy: [
      "Arbeitskleidung gehört nicht zur Alltagswäsche: Öl, Staub und Fett brauchen die passende Temperatur und eine eigene Ladung.",
      "Weil Waschbar bis 24 Uhr geöffnet hat, klappt das auch nach einer späten Schicht. Warnschutz und Funktionsstoffe bitte ohne Weichspüler.",
    ],
    href: "/ratgeber/arbeitskleidung-waschen-monteure-handwerker",
    link: "Arbeitskleidung richtig waschen",
  },
  {
    title: "Sportsachen, die nicht mehr riechen",
    copy: [
      "Trikots, Laufshirts und Trainingsjacken aus Funktionsstoff mögen keine Hitze und keinen Weichspüler. Sonst bleibt der Schweißgeruch in den Fasern.",
      "Wasche sie bei 30 bis 40 Grad mit Flüssigwaschmittel und lass in der Trommel genug Platz.",
    ],
    href: "/ratgeber/funktionskleidung-sportkleidung-waschen",
    link: "Funktionskleidung waschen",
  },
  {
    title: "Hundedecke und Tierbett waschen",
    copy: [
      "Tierhaare und Gerüche gehören nicht in die Maschine, in der danach deine Kleidung läuft. Deshalb gibt es bei Waschbar Heidelberg eine eigene Pet Station.",
      "Schüttle Decken vorher gut aus, damit grobe Haare draußen bleiben, und wasche sie so warm, wie das Etikett erlaubt.",
    ],
    href: "/ratgeber/hundedecke-tierdecke-waschen",
    link: "Tierdecken richtig waschen",
  },
];

const faqs = [
  {
    question: "Muss ich Waschmittel mitbringen?",
    answer:
      "Nein. Waschmittel und Weißspüler sind bei Waschbar Heidelberg kostenlos. Du wählst sie am Kassenautomaten mit aus.",
  },
  {
    question: "Wie sind die Öffnungszeiten des Waschsalons in Heidelberg?",
    answer: "Täglich von 06:00 bis 24:00 Uhr, auch an Sonn- und Feiertagen. Ein Termin oder eine Reservierung ist nicht nötig.",
  },
  {
    question: "Was kostet Waschen und Trocknen?",
    answer:
      "Die 7-kg-Maschine kostet ab 4,50 € pro Waschgang, die 15-kg-Maschine ab 9,00 € (30–60° ohne Vorwäsche; 90°, Vorwäsche und Wolle kosten 5,00 € bzw. 10,00 €). Der Trockner kostet 2,00 € pro 10 Minuten. Mit der Mitgliedskarte sparst du 10 % auf jeden Einkauf.",
  },
  {
    question: "Lohnt sich der Waschsalon für Studierende und WGs?",
    answer:
      "Ja. Du brauchst keine eigene Maschine und keinen Platz im Waschkeller-Plan. Mehrere Maschinen laufen gleichzeitig, und in die 15-kg-Trommel passt die Wäsche mehrerer Mitbewohner auf einmal. Wer regelmäßig wäscht, spart mit der Mitgliedskarte 10 %.",
  },
  {
    question: "Passen Bettdecken in die Maschinen?",
    answer:
      "Ja. Die 15-kg-Trommel ist für Bettdecken, Kissen und große Wäschemengen gedacht. Danach kannst du direkt vor Ort trocknen.",
  },
  {
    question: "Kann ich Tierdecken und Putzlappen waschen?",
    answer:
      "Ja. Für Tierdecken gibt es die Pet Station, für Wischmopps und Putztücher die Cleaning Station. So kommen Tierhaare und Putzreste nicht in die Maschinen für die normale Wäsche.",
  },
  {
    question: "Hat der Waschsalon in Heidelberg auch sonntags geöffnet?",
    answer:
      "Ja. Waschbar Heidelberg ist jeden Tag von 06:00 bis 24:00 Uhr geöffnet, auch sonntags und an Feiertagen. So kannst du auch dann waschen, wenn die Hausordnung die eigene Maschine verbietet.",
  },
  {
    question: "Wie lange dauert ein Waschgang?",
    answer:
      "Ein Waschgang dauert ab 29 Minuten. Im Trockner ist die Wäsche meist nach 20 bis 30 Minuten trocken. Mit Waschen und Trocknen bist du also in rund einer Stunde fertig.",
  },
  {
    question: "Wo genau ist der Waschsalon und wie komme ich hin?",
    answer: `${location.address}. ${location.transitCopy} ${location.parkingCopy}`,
  },
  {
    question: "Ist Waschbar eine Wäscherei oder Reinigung?",
    answer:
      "Nein. Waschbar ist ein SB-Waschsalon: Du wäschst und trocknest deine Wäsche selbst an unseren Maschinen. Eine chemische Reinigung oder einen Abholservice gibt es nicht. Dafür geht es schnell, ohne Termin und ohne tagelanges Warten.",
  },
  {
    question: "Gilt die Mitgliedskarte auch in Heidelberg?",
    answer:
      "Ja, die Waschbar Mitgliedskarte gilt in Heidelberg und Ludwigshafen. Du sparst 10 % auf jeden Einkauf. Zeitlich begrenzt bekommst du beim Kauf 6,50 € Startguthaben.",
  },
];

function JsonLd() {
  const business = buildLocalBusinessJsonLd(location);
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Waschbar", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Waschsalon Heidelberg", item: absoluteUrl("/heidelberg") },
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

// Real photos: the wide entrance shot on desktop, the portrait WASH wall on phones.
function HeroPicture() {
  const common = { alt: "Waschbar Heidelberg: Eingangsbereich mit Holzlamellenwand, Waschbar-Logo und Kassenautomat", sizes: "100vw" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({
    ...common,
    src: photo("entrance"),
    width: 2048,
    height: 1152,
  });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({
    ...common,
    src: photo("wash-wall"),
    width: 1152,
    height: 2048,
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

export default function HeidelbergPage() {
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
              <p className={styles.heroKicker}>SB Waschsalon · Rohrbacher Str. 83-85</p>
              <h1 className={styles.heroTitle}>Waschsalon Heidelberg</h1>
              <p className={styles.heroLead}>
                WG-Wäsche, Bettdecken, Sportsachen: in einer Stunde gewaschen und getrocknet.{" "}
                <strong>Waschmittel gratis</strong>, ohne Termin.
              </p>
            </div>

            <div className={styles.heroSide}>
              <a
                className={styles.ratingRow}
                href={location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="pin" />
                <span>
                  <strong>{location.street}</strong> · {location.postalCode} {location.addressLocality}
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
            <p className={styles.headKicker}>Waschsalon Heidelberg</p>
            <h2 id="intro-title" className={styles.introTitle}>
              Dein <span className={styles.nowrap}>SB-Waschsalon</span> in Heidelberg, ohne Termin.
            </h2>
          </div>
          <div className={styles.introBody}>
            <p className={styles.introLead}>
              Waschbar Heidelberg ist ein moderner Selbstbedienungs-Waschsalon in der Rohrbacher
              Straße 83-85. Hier wäschst und trocknest du deine Wäsche selbst, an jedem Tag der
              Woche von 6 bis 24 Uhr, ohne Termin und ohne Reservierung.
            </p>
            <p>
              Der Waschsalon ist für den Alltag in Heidelberg gemacht: für Studierende ohne eigene
              Maschine, für WGs mit dem Wäscheberg aus mehreren Zimmern, für Monteure nach der
              Schicht und für alle, deren Bettdecke nicht in die Trommel zuhause passt. Es gibt
              Waschmaschinen mit 7 und 15 Kilogramm Fassungsvermögen und leistungsstarke
              Trockner. Weil mehrere Maschinen gleichzeitig laufen, ist auch eine große Ladung in
              rund einer Stunde gewaschen und trocken.
            </p>
            <p>
              <strong>Waschmittel und Weißspüler sind im Preis enthalten</strong>, du bringst also
              nur deine Wäsche mit. Für Tierdecken gibt es eine eigene Pet Station, für Wischmopps
              und Putzlappen die Cleaning Station. So landen Hundehaare und Putzreste nie in den
              Maschinen für deine Kleidung.
            </p>
            <p className={styles.introNote}>
              Kein Waschkeller-Plan, kein Warten auf die eine Maschine im Haus: Du kommst, wenn es
              dir passt, auch spät nach der Vorlesung oder am Sonntag. Du suchst eine{" "}
              <strong>Wäscherei oder Reinigung in Heidelberg</strong>? Waschbar ist ein
              SB-Waschsalon: Du wäschst selbst, schnell und günstig, statt deine Wäsche abzugeben.
            </p>
          </div>
        </section>

        {/* 01 Prices */}
        <section className={styles.block} id="preise">
          <div className={styles.headRow}>
            <SectionHead kicker="Preise" title={<>Was Waschen hier kostet.</>} />
            <p className={styles.headLead}>
              Im Waschsalon Heidelberg zahlst du nur, was du wirklich wäschst: kein Abo, keine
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
              Preis, bevor du bezahlst. Mehr dazu im{" "}
              <Link href="/ratgeber/sb-waschsalon-erster-besuch-ablauf">Guide zum ersten Besuch</Link>.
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
                Trockner. Kaufen kannst du sie direkt im Waschsalon. Praktisch für alle, die jede
                Woche waschen, zum Beispiel als WG.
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
              Heidelberg wäschst du auch das, wofür die Maschine zuhause zu klein ist oder für das
              es im Studentenwohnheim gar keine gibt.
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
              src="/images/waschbar-location-heidelberg-premium.webp"
              alt="Eingangsbereich von Waschbar Heidelberg mit Holzlamellenwand, Logo und offener Tür zur Straße"
              fill
              sizes="(min-width: 960px) 50vw, 100vw"
            />
          </div>
          <div className={styles.visitPanel}>
            <p className={styles.headKicker}>Anfahrt</p>
            <h2 className={styles.visitAddress}>
              Rohrbacher Str. 83-85
              <span>69115 Heidelberg</span>
            </h2>
            <p className={styles.visitText}>
              Unser Waschsalon liegt an der Rohrbacher Straße im Heidelberger Stadtgebiet und ist
              mit Bus und Bahn sowie zu Fuß gut erreichbar. Wer mit großer Wäsche oder mehreren
              Taschen kommt, plant die Route am besten vorher in Google Maps.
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
                <dd>{location.parkingCopy}</dd>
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

        {/* 06 Photos */}
        <section className={styles.block}>
          <div className={styles.headRow}>
            <SectionHead kicker="Eindrücke" title={<>Hell. Modern. Aufgeräumt.</>} />
            <p className={styles.headLead}>
              So sieht es bei Waschbar Heidelberg aus: lange Reihen Waschmaschinen, eine eigene
              Trocknerwand, Pet Station und Cleaning Station. Weitere Fotos und Bewertungen findest
              du im{" "}
              <a href={location.mapsUrl} target="_blank" rel="noopener noreferrer">
                Google-Profil von Waschbar Heidelberg
              </a>
              .
            </p>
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
            <SectionHead kicker="Tipps für deinen Waschtag" title={<>Besser waschen in Heidelberg.</>} />
            <p className={styles.headLead}>
              Kurz erklärt, was beim Waschen im Waschsalon wirklich hilft. Mehr Tipps findest du
              in unserem <Link href="/ratgeber">Ratgeber</Link>.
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
            <SectionHead kicker="FAQ" title={<>Häufige Fragen zum Waschsalon Heidelberg.</>} />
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
            <strong>Waschsalon Ludwigshafen</strong>
            <span>{otherLocation.street} →</span>
          </Link>
          <Link href="/ratgeber/waschsalon-heidelberg-studierende-wg">
            <small>Ratgeber</small>
            <strong>Waschsalon für Studierende &amp; WGs</strong>
            <span>Weiterlesen →</span>
          </Link>
          <Link href="/ratgeber/waschsalon-finden-checkliste">
            <small>Ratgeber</small>
            <strong>Guten Waschsalon finden</strong>
            <span>Die Checkliste →</span>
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
