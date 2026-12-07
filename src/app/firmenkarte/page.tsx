import type { Metadata } from "next";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { Icon } from "../components/Icon";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { contactInfo, locations } from "../data/site-data";
import { absoluteUrl } from "../seo";
import { EnquiryForm } from "./EnquiryForm";
import s from "./page.module.css";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Firmenkarte für Unternehmen | Waschbar Ludwigshafen & Heidelberg",
  description:
    "Die Waschbar Firmenkarte für Gastronomie, Hotels, Ferienwohnungen, Salons, Praxen und Handwerk: Berufswäsche selbst waschen in Ludwigshafen und Heidelberg, täglich 6–24 Uhr. Persönliches Angebot auf Anfrage.",
  alternates: { canonical: "/firmenkarte" },
  openGraph: {
    title: "Waschbar Firmenkarte für Unternehmen",
    description:
      "Handtücher, Bettwäsche und Arbeitskleidung selbst waschen, mit einer Karte für Ihr Unternehmen. Persönliches Angebot auf Anfrage.",
    images: ["/images/firmenkarte/waschbar-firmenkarte-hero-wide.webp"],
    type: "website",
    url: absoluteUrl("/firmenkarte"),
    locale: "de_DE",
    siteName: "Waschbar",
  },
};

const img = (name: string) => `/images/firmenkarte/waschbar-firmenkarte-${name}.webp`;
const CARD = img("card");

const industries = [
  { title: "Gastronomie & Café", copy: "Kochjacken, Schürzen, Geschirrtücher und Servietten.", image: img("ind-gastro") },
  { title: "Hotel & Ferienwohnung", copy: "Bettwäsche, Decken und Handtücher nach jedem Gästewechsel.", image: img("ind-hotel") },
  { title: "Friseur, Kosmetik & Physio", copy: "Handtücher und Liegenbezüge, die jeden Tag anfallen.", image: img("ind-beauty") },
  { title: "Handwerk & Montage", copy: "Arbeitskleidung, Warnwesten und Monteurzimmer-Wäsche.", image: img("ind-work") },
  { title: "Pflege & Praxis", copy: "Kasacks, Berufskleidung und Handtücher fürs Team.", image: img("ind-care") },
  { title: "Sportverein & Fitness", copy: "Trikots, Trainingskleidung und Handtücher nach dem Spieltag.", image: img("ind-sport") },
];

const steps = [
  {
    title: "Anfrage senden",
    copy: "Sagen Sie uns kurz, was Sie waschen und wie viel ungefähr pro Woche anfällt. Per Formular, E-Mail oder Telefon.",
  },
  {
    title: "Persönliches Angebot erhalten",
    copy: "Wir melden uns mit einem Angebot, das zu Ihrer Wäschemenge und Ihrem Standort passt.",
  },
  {
    title: "Mit der Karte waschen",
    copy: "Ihr Team wäscht in Ludwigshafen oder Heidelberg und bezahlt an der Maschine mit der Firmenkarte.",
  },
];

const benefits = [
  { icon: "clock", title: "Waschen, wann es passt", copy: "Täglich von 6 bis 24 Uhr, auch sonn- und feiertags. Keine Abholtermine." },
  { icon: "washer", title: "Große Mengen auf einmal", copy: "15-kg-Maschinen für Bett- und Tischwäsche, mehrere Maschinen parallel." },
  { icon: "drop", title: "Waschmittel inklusive", copy: "Waschmittel und Weißspüler sind im Preis enthalten. Ihr Team bringt nur die Wäsche." },
  { icon: "card", title: "Kein privates Geld", copy: "Ihre Mitarbeitenden bezahlen mit der Firmenkarte statt mit eigenem Geld." },
  { icon: "shirt", title: "Spezialwäsche getrennt", copy: "Putzlappen und Mopps in der Cleaning Station, getrennt von Handtüchern und Kochjacken." },
  { icon: "pin", title: "Zwei Standorte", copy: "Ludwigshafen, Prinzregentenstraße 60, und Heidelberg, Rohrbacher Straße 83-85." },
];

const compare = [
  { label: "Wann gewaschen wird", us: "Täglich 6–24 Uhr, ohne Termin", them: "Zu festen Abhol- und Lieferterminen" },
  { label: "Wann die Wäsche zurück ist", us: "In rund einer Stunde, direkt vor Ort", them: "Oft erst nach einigen Tagen" },
  { label: "Wie abgerechnet wird", us: "Pro Maschine, mit persönlichem Angebot", them: "Meist pro Kilo oder pro Teil" },
];

const faqs = [
  {
    question: "Was ist die Waschbar Firmenkarte?",
    answer:
      "Die Firmenkarte ist die Waschbar Karte für Unternehmen. Ihre Mitarbeitenden waschen und trocknen damit Berufswäsche in unseren SB-Waschsalons und bezahlen an der Maschine mit der Karte statt mit privatem Geld.",
  },
  {
    question: "Was kostet die Firmenkarte?",
    answer:
      "Sie bekommen ein persönliches Angebot, das sich nach Ihrer Wäschemenge richtet. Zur Orientierung: Ein Waschgang kostet ab 4,50 € (7 kg) bzw. ab 9,00 € (15 kg), Trocknen 2,00 € pro 10 Minuten, Waschmittel ist immer inklusive.",
  },
  {
    question: "Für welche Unternehmen eignet sich die Firmenkarte?",
    answer:
      "Für alle Betriebe mit regelmäßiger Wäsche: Gastronomie und Cafés, Hotels, Pensionen und Ferienwohnungen, Friseure, Kosmetik- und Physiopraxen, Handwerksbetriebe, Pflegedienste und Praxen sowie Sportvereine.",
  },
  {
    question: "Holen Sie die Wäsche ab?",
    answer:
      "Nein. Waschbar ist ein Selbstbedienungs-Waschsalon. Ihr Team bringt die Wäsche vorbei und wäscht sie selbst, dafür ohne Abholtermine und täglich von 6 bis 24 Uhr.",
  },
  {
    question: "Wo gilt die Firmenkarte?",
    answer:
      "In unseren Waschsalons in Ludwigshafen (Prinzregentenstraße 60) und Heidelberg (Rohrbacher Straße 83-85).",
  },
  {
    question: "Wie schnell ist die Wäsche fertig?",
    answer:
      "Ein Waschgang dauert ab 29 Minuten, im Trockner ist die Wäsche meist nach 20 bis 30 Minuten trocken. Weil mehrere Maschinen gleichzeitig laufen, ist auch eine große Ladung in rund einer Stunde erledigt.",
  },
];

function JsonLd() {
  const service = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Waschbar Firmenkarte",
    serviceType: "Selbstbedienungs-Waschsalon für Unternehmen",
    description:
      "Firmenkarte für Unternehmen: Berufswäsche selbst waschen und trocknen in den Waschbar SB-Waschsalons in Ludwigshafen und Heidelberg. Persönliches Angebot auf Anfrage.",
    url: absoluteUrl("/firmenkarte"),
    areaServed: [
      { "@type": "City", name: "Ludwigshafen am Rhein" },
      { "@type": "City", name: "Heidelberg" },
      { "@type": "City", name: "Mannheim" },
    ],
    provider: locations.map((location) => ({
      "@type": "DryCleaningOrLaundry",
      "@id": absoluteUrl(`${location.href}#business`),
      name: location.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: location.street,
        postalCode: location.postalCode,
        addressLocality: location.addressLocality,
        addressCountry: "DE",
      },
      telephone: contactInfo.phone,
    })),
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Waschbar", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Firmenkarte", item: absoluteUrl("/firmenkarte") },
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
      {[service, breadcrumb, faqPage].map((schema, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  );
}

// Wood-slat backdrop (AI, Codex, 5 Dec 2026) in the style of the Mitgliedskarte hero; the card is a separate cut-out on top.
function HeroBackdrop() {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: img("backdrop-wide"), width: 1672, height: 941 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: img("backdrop-tall"), width: 1024, height: 1536, preload: true });
  return (
    <picture className={s.heroBackdrop}>
      <source media="(min-width: 960px)" srcSet={desktop} />
      <source srcSet={mobile} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- decorative backdrop, alt="" from getImageProps */}
      <img {...rest} />
    </picture>
  );
}

function Kicker({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={light ? s.kickerLight : s.kicker}>{children}</p>;
}

export default function FirmenkartePage() {
  return (
    <>
      <JsonLd />
      <main className={`site-shell ${s.page}`}>
        <SiteHeader />

        {/* Hero: sibling of the Mitgliedskarte hero – wood wall, big centred headline, the card in front */}
        <section className={s.hero}>
          <HeroBackdrop />
          <div className={s.heroInner}>
            <span className={s.heroPill}>Für Unternehmen in Ludwigshafen &amp; Heidelberg</span>
            <h1 className={s.heroTitle}>
              <span>Die Waschbar</span>
              <span>Firmenkarte</span>
            </h1>
            <div className={s.heroCard}>
              <Image src={CARD} alt="Waschbar Firmenkarte für Unternehmen" width={1559} height={1064} preload sizes="(min-width: 960px) 520px, 82vw" />
            </div>
            <div className={s.heroActions}>
              <a className={s.btnPrimary} href="#anfrage">
                <Icon name="mail" /> Angebot anfragen
              </a>
              <a className={s.btnLight} href={`tel:${contactInfo.phoneHref}`}>
                <Icon name="phone" /> {contactInfo.phone}
              </a>
            </div>
          </div>
        </section>

        {/* What it is + key facts (main SEO text) */}
        <section className={s.intro} aria-labelledby="fk-intro">
          <Kicker>Firmenkarte</Kicker>
          <h2 id="fk-intro" className={s.h2Center}>
            Berufswäsche selbst waschen, wann es Ihrem Betrieb passt.
          </h2>
          <p className={s.leadCenter}>
            Mit der Waschbar Firmenkarte wäscht Ihr Team Handtücher, Bettwäsche, Tischwäsche und
            Arbeitskleidung selbst in unseren SB-Waschsalons in Ludwigshafen und Heidelberg. Ohne
            Abholtermine, mit großen Maschinen und Waschmittel inklusive. Was die Karte für Ihren
            Betrieb kostet, klären wir in einem persönlichen Angebot.
          </p>
          <dl className={s.stats}>
            <div>
              <dt>Täglich geöffnet</dt>
              <dd>6–24 Uhr</dd>
            </div>
            <div>
              <dt>Größte Trommel</dt>
              <dd>15 kg</dd>
            </div>
            <div>
              <dt>Waschmittel</dt>
              <dd>0 €</dd>
            </div>
            <div>
              <dt>Standorte</dt>
              <dd>2</dd>
            </div>
          </dl>
        </section>

        {/* Industries */}
        <section className={s.sectionSoft} id="branchen">
          <div className={s.headSplit}>
            <div>
              <Kicker>Für wen</Kicker>
              <h2 className={s.h2}>Für Betriebe, bei denen jede Woche Wäsche anfällt.</h2>
            </div>
            <p className={s.lead}>
              Ob Restaurant, Hotel, Salon oder Handwerksbetrieb: Die Firmenkarte passt überall dort,
              wo Textilien regelmäßig sauber werden müssen.
            </p>
          </div>
          <div className={s.industries} role="list">
            {industries.map((item) => (
              <article className={s.industry} role="listitem" key={item.title}>
                <div className={s.industryImage}>
                  <Image src={item.image} alt="" fill sizes="(min-width: 960px) 30vw, 70vw" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Process: a real sequence, so numbered */}
        <section className={s.process} id="ablauf">
          <div className={s.processPhoto}>
            <Image
              src="/images/ludwigshafen/waschbar-ludwigshafen-kasse-wall.webp"
              alt="Kassenautomat und Waschmittelausgabe an der Holzwand bei Waschbar Ludwigshafen"
              fill
              sizes="(min-width: 960px) 40vw, 100vw"
            />
          </div>
          <div className={s.processCopy}>
            <Kicker>Ablauf</Kicker>
            <h2 className={s.h2}>So kommt Ihr Betrieb zur Firmenkarte.</h2>
            <ol className={s.steps}>
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className={s.stepNo}>{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Benefits on navy */}
        <section className={s.benefits} id="vorteile">
          <div className={s.headSplit}>
            <div>
              <Kicker light>Ihre Vorteile</Kicker>
              <h2 className={s.h2Light}>Warum Betriebe bei Waschbar waschen.</h2>
            </div>
            <p className={s.leadLight}>
              Kein Wäscherei-Vertrag mit festen Abholzeiten: Ihr Team wäscht genau dann, wenn Wäsche
              anfällt, und ist in rund einer Stunde fertig.
            </p>
          </div>
          <ul className={s.benefitList}>
            {benefits.map((item) => (
              <li key={item.title}>
                <span className={s.benefitIcon}>
                  <Icon name={item.icon} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Comparison */}
        <section className={s.section} id="vergleich">
          <div className={s.headCenter}>
            <Kicker>Im Vergleich</Kicker>
            <h2 className={s.h2Center}>Selbst waschen oder Wäscherei-Service?</h2>
          </div>
          <div className={s.compare} role="table" aria-label="Waschbar Firmenkarte im Vergleich zu einer Wäscherei mit Abholservice">
            <div className={s.compareHead} role="row">
              <span role="columnheader" />
              <span role="columnheader" className={s.compareUs}>
                <Image src={CARD} alt="" width={1559} height={1064} sizes="72px" />
                Waschbar Firmenkarte
              </span>
              <span role="columnheader">Wäscherei mit Abholservice</span>
            </div>
            {compare.map((row) => (
              <div className={s.compareRow} role="row" key={row.label}>
                <span role="rowheader">{row.label}</span>
                <span role="cell" className={s.compareUsCell}>
                  {row.us}
                </span>
                <span role="cell">{row.them}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Enquiry */}
        <section className={s.enquiry} id="anfrage">
          <div className={s.enquiryCopy}>
            <Kicker light>Angebot anfragen</Kicker>
            <h2 className={s.h2Light}>Persönliches Angebot für Ihren Betrieb.</h2>
            <p className={s.leadLight}>
              Ein paar Angaben genügen. Wir melden uns mit einem Angebot, das zu Ihrer Wäschemenge
              und Ihrem Standort passt.
            </p>
            <ul className={s.contact}>
              <li>
                <Icon name="phone" />
                <a href={`tel:${contactInfo.phoneHref}`}>{contactInfo.phone}</a>
              </li>
              <li>
                <Icon name="mail" />
                <a href={`mailto:${contactInfo.email}?subject=${encodeURIComponent("Anfrage Firmenkarte")}`}>{contactInfo.email}</a>
              </li>
            </ul>
            <div className={s.enquiryCard} aria-hidden="true">
              <Image src={CARD} alt="" width={1559} height={1064} sizes="(min-width: 960px) 360px, 60vw" />
            </div>
          </div>
          <EnquiryForm phone={contactInfo.phone} phoneHref={contactInfo.phoneHref} />
        </section>

        {/* Ratgeber for business customers */}
        <nav className={s.more} aria-label="Ratgeber für Betriebe">
          <Link href="/ratgeber/gastronomie-waesche-kochjacke-schuerze-geschirrtuch-waschen">
            <small>Ratgeber Gastronomie</small>
            <strong>Kochjacken, Schürzen und Geschirrtücher waschen</strong>
            <span>Temperaturen, Flecken, Hygiene</span>
          </Link>
          <Link href="/ratgeber/ferienwohnung-monteurzimmer-waesche-organisieren">
            <small>Ratgeber Ferienwohnung</small>
            <strong>Wäsche für Ferienwohnung und Monteurzimmer</strong>
            <span>Sets pro Bett, Mengen, Ablauf</span>
          </Link>
          <Link href="/ratgeber/handtuecher-friseur-kosmetik-physio-waschen">
            <small>Ratgeber Salon &amp; Praxis</small>
            <strong>Handtücher für Friseur, Kosmetik und Physio</strong>
            <span>Haarfarbe, Massageöl, Trockner</span>
          </Link>
        </nav>

        {/* FAQ */}
        <section className={s.sectionSoft} id="faq">
          <div className={s.faqLayout}>
            <div>
              <Kicker>FAQ</Kicker>
              <h2 className={s.h2}>Häufige Fragen zur Firmenkarte.</h2>
            </div>
            <div className={s.faqList}>
              {faqs.map((faq) => (
                <details className={s.faqItem} key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <nav className={s.more} aria-label="Weiterlesen">
          <Link href="/ludwigshafen">
            <small>Standort</small>
            <strong>Waschsalon Ludwigshafen</strong>
            <span>Prinzregentenstraße 60</span>
          </Link>
          <Link href="/heidelberg">
            <small>Standort</small>
            <strong>Waschsalon Heidelberg</strong>
            <span>Rohrbacher Str. 83-85</span>
          </Link>
          <Link href="/rabattkarte">
            <small>Für Privatkunden</small>
            <strong>Mitgliedskarte</strong>
            <span>10 % auf jeden Einkauf</span>
          </Link>
        </nav>

        <SiteFooter />
      </main>
    </>
  );
}
