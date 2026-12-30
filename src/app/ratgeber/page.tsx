import type { Metadata } from "next";
import Link from "next/link";
import { BlogCard } from "../components/BlogCard";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { blogPosts, getBlogPost } from "../data/blog-posts";
import { absoluteUrl } from "../seo";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Ratgeber | Waschtipps & Waschsalon-Guides | Waschbar",
  description:
    "Wäsche-Ratgeber von Waschbar: Waschtemperaturen, Fleckenentfernung, Bettdecken waschen und praktische Guides zu unseren SB-Waschsalons in Heidelberg und Ludwigshafen.",
  alternates: {
    canonical: "/ratgeber",
  },
  openGraph: {
    title: "Ratgeber | Waschtipps & Waschsalon-Guides | Waschbar",
    description:
      "Praktische Wäsche-Tipps und Guides zu den Waschbar SB-Waschsalons in Heidelberg und Ludwigshafen.",
    url: absoluteUrl("/ratgeber"),
    type: "website",
    images: ["/images/waschbar-use-cases-scene-v2.webp"],
  },
};

// Every article grouped by topic as plain text links, so readers (and crawlers) reach each guide
// from the index in one step. Add new slugs here when publishing.
const topics: Array<{ title: string; slugs: string[] }> = [
  {
    title: "Waschsalon & Standorte",
    slugs: [
      "waschsalon-heidelberg-studierende-wg",
      "waschsalon-ludwigshafen-familien-pendler",
      "waschsalon-ludwigshafen-preise-kosten",
      "waescherei-ludwigshafen-waschsalon-reinigung",
      "sb-waschsalon-erster-besuch-ablauf",
      "waschsalon-finden-checkliste",
      "waschsalon-oder-eigene-waschmaschine-kosten",
      "waschmaschine-kaputt-was-tun-waschsalon",
      "sonntags-waesche-waschen-ruhezeiten",
    ],
  },
  {
    title: "Decken, Betten & große Teile",
    slugs: [
      "bettdecke-kissen-waschen-grosse-waschmaschine",
      "matratzenschoner-topper-waschen",
      "kuscheldecke-plaid-waschen",
      "hundedecke-tierdecke-waschen",
      "bettwaesche-wechseln-wie-oft-waschen",
      "daunenjacke-waschen-waschmaschine",
      "schlafsack-waschen-daune-kunstfaser",
      "gardinen-vorhaenge-waschen",
      "kuscheltiere-waschen",
    ],
  },
  {
    title: "Richtig waschen",
    slugs: [
      "waschtemperatur-30-40-60-grad-guide",
      "wie-viel-waesche-passt-in-7-kg-15-kg-trommel",
      "waesche-sortieren-farbe-temperatur",
      "waschmittel-dosieren-wasserhaerte-heidelberg-ludwigshafen",
      "weisse-waesche-grauschleier-vermeiden",
      "flecken-entfernen-hausmittel-vor-waschgang",
    ],
  },
  {
    title: "Kleidung & Stoffe",
    slugs: [
      "funktionskleidung-sportkleidung-waschen",
      "arbeitskleidung-waschen-monteure-handwerker",
      "wollpullover-wolle-waschen-waschmaschine",
      "babywaesche-kinderkleidung-waschen",
      "handtuecher-waschen-wie-oft-temperatur",
    ],
  },
  {
    title: "Trocknen & Haushalt",
    slugs: [
      "trockner-was-darf-rein-pflegesymbole",
      "waesche-trocknen-wohnung-schimmel-winter",
      "wg-waesche-organisieren-waschplan",
      "wischmopp-putzlappen-waschen",
    ],
  },
  {
    title: "Für Firmenkunden",
    slugs: [
      "ferienwohnung-monteurzimmer-waesche-organisieren",
      "gastronomie-waesche-kochjacke-schuerze-geschirrtuch-waschen",
      "handtuecher-friseur-kosmetik-physio-waschen",
    ],
  },
];

function RatgeberCollectionJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Waschbar Ratgeber",
    url: absoluteUrl("/ratgeber"),
    description: metadata.description,
    isPartOf: {
      "@type": "WebSite",
      name: "Waschbar",
      url: absoluteUrl("/"),
    },
    hasPart: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/ratgeber/${post.slug}`),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function RatgeberBreadcrumbJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Waschbar", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Ratgeber", item: absoluteUrl("/ratgeber") },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function RatgeberIndexPage() {
  return (
    <>
      <RatgeberCollectionJsonLd />
      <RatgeberBreadcrumbJsonLd />
      <main className="site-shell ratgeber-shell">
        <SiteHeader />

        <section className="ratgeber-intro">
          <p className="section-kicker">Ratgeber</p>
          <h1>Wäsche-Tipps &amp; Waschsalon-Guides</h1>
          <p className="ratgeber-intro-copy">
            Praktisches Wissen rund um Waschen, Trocknen und den Alltag im
            SB-Waschsalon – von Waschtemperaturen über Fleckenentfernung bis
            zu Guides für Heidelberg und Ludwigshafen.
          </p>
        </section>

        <section className="section ratgeber-grid-section">
          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <BlogCard post={post} key={post.slug} priority={index < 2} />
            ))}
          </div>
        </section>

        <section className="section ratgeber-topics" aria-labelledby="ratgeber-topics-title">
          <p className="section-kicker">Nach Thema</p>
          <h2 id="ratgeber-topics-title">Alle Ratgeber auf einen Blick</h2>
          <div className="ratgeber-topics-grid">
            {topics.map((topic) => (
              <nav className="ratgeber-topic" aria-label={topic.title} key={topic.title}>
                <h3>{topic.title}</h3>
                <ul>
                  {topic.slugs
                    .map((slug) => getBlogPost(slug))
                    .filter((post): post is NonNullable<typeof post> => Boolean(post))
                    .map((post) => (
                      <li key={post.slug}>
                        <Link href={`/ratgeber/${post.slug}`}>{post.title}</Link>
                      </li>
                    ))}
                </ul>
              </nav>
            ))}
          </div>
        </section>

        <SiteFooter />
      </main>
    </>
  );
}
