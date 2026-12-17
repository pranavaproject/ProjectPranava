import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import Reveal from "@/components/Reveal";
import {
  SlokaActionsBar,
  SlokaPrivateJournal,
} from "@/components/gita/SlokaActionsClient";
import SlokaHeroTranslit from "@/components/gita/SlokaHeroTranslit";
import SlokaPadaExplorer from "@/components/gita/SlokaPadaExplorer";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getSloka,
  PUBLISHED_SLOKA_PATHS,
  SLOKAS,
} from "@/data/slokas";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

interface SlokaPageProps {
  params: Promise<{ chapter: string; sloka: string }>;
}

const PUBLISHED_HUB_PATHS = new Set([
  "/bhagavad-gita",
  ...Array.from({ length: 18 }, (_, i) => `/bhagavad-gita/chapter-${i + 1}`),
]);

function isPublishedTarget(href: string): boolean {
  return PUBLISHED_SLOKA_PATHS.has(href) || PUBLISHED_HUB_PATHS.has(href);
}

export function generateStaticParams() {
  return SLOKAS.map((s) => ({
    chapter: `chapter-${s.chapter}`,
    sloka: s.slug,
  }));
}

export async function generateMetadata({
  params,
}: SlokaPageProps): Promise<Metadata> {
  const { chapter, sloka } = await params;
  const entry = getSloka(chapter, sloka);
  if (!entry) return {};

  return {
    title: entry.metaTitle.replace(/\s*\|\s*Project\s*Pranava$/i, ""),
    description: entry.metaDescription,
    keywords: entry.keywords,
    alternates: {
      canonical: entry.urlPath,
    },
    openGraph: {
      title: entry.metaTitle,
      description: entry.metaDescription,
      type: "article",
      url: `${SITE_CONFIG.url}${entry.urlPath}`,
      images: [
        {
          url: EDITORIAL_IMAGES.gita.src,
          alt: EDITORIAL_IMAGES.gita.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.metaTitle,
      description: entry.metaDescription,
      images: [EDITORIAL_IMAGES.gita.src],
    },
  };
}

export default async function SlokaPage({ params }: SlokaPageProps) {
  const { chapter, sloka } = await params;
  const entry = getSloka(chapter, sloka);
  if (!entry) notFound();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Bhagavad Gita",
        item: `${SITE_CONFIG.url}/bhagavad-gita`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Chapter ${entry.chapter}`,
        item: `${SITE_CONFIG.url}/bhagavad-gita/chapter-${entry.chapter}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: `Sloka ${entry.slokaNumber}`,
        item: `${SITE_CONFIG.url}${entry.urlPath}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entry.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: entry.metaTitle.replace(/\s*\|\s*Project\s*Pranava$/i, ""),
    description: entry.metaDescription,
    image: `${SITE_CONFIG.url}${EDITORIAL_IMAGES.gita.src}`,
    inLanguage: "en",
    datePublished: SITE_CONFIG.publishedDateIso,
    dateModified: SITE_CONFIG.publishedDateIso,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.editorialCredit,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    mainEntityOfPage: `${SITE_CONFIG.url}${entry.urlPath}`,
  };

  const prevHref =
    entry.prevLink && isPublishedTarget(entry.prevLink.href)
      ? entry.prevLink.href
      : null;
  const nextHref =
    entry.nextLink && isPublishedTarget(entry.nextLink.href)
      ? entry.nextLink.href
      : null;

  return (
    <>
      <ReadingProgressBar />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero: Breadcrumb, Sanskrit, Transliteration, Heading, Translation, Context */}
      <section
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "40px 24px 72px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "24px",
        }}
      >
        <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
          <Link href="/bhagavad-gita">Bhagavad Gita</Link> &nbsp;/&nbsp;{" "}
          <Link href={`/bhagavad-gita/chapter-${entry.chapter}`}>
            Chapter {entry.chapter} · {entry.chapterTitle}
          </Link>{" "}
          &nbsp;/&nbsp; Sloka {entry.slokaNumber}
        </div>

        <SlokaHeroTranslit
          slokaId={entry.id}
          speaker={entry.speaker}
          sanskrit={entry.sanskrit}
          transliteration={entry.transliteration}
        />

        <div
          style={{ width: "64px", height: "1px", background: "var(--gold-border)" }}
        />

        <h1
          className="font-heading"
          style={{
            margin: 0,
            maxWidth: "760px",
            fontWeight: 700,
            fontSize: "clamp(30px, 4vw, 46px)",
            lineHeight: 1.25,
            color: "var(--indigo)",
          }}
        >
          {entry.heading}
        </h1>

        <p style={{ margin: 0, maxWidth: "700px", fontSize: "20px" }}>
          “{entry.translation}”
        </p>

        <p
          style={{
            margin: 0,
            maxWidth: "620px",
            fontSize: "15px",
            color: "var(--ink-muted)",
          }}
        >
          {entry.sceneContext}
        </p>

        <SlokaActionsBar
          slokaId={entry.id}
          heading={entry.heading}
          sanskrit={entry.sanskrit}
          translation={entry.translation}
          urlPath={entry.urlPath}
        />

        <div style={{ fontSize: "13px", color: "var(--gold-text)" }}>
          {entry.translationSource} · Reviewed by {SITE_CONFIG.editorialCredit}{" "}
          · Updated {SITE_CONFIG.effectiveDate}
        </div>
      </section>

      {/* Four quarters + word-by-word */}
      <SlokaPadaExplorer padas={entry.padas} />

      {/* The meaning */}
      <Reveal>
        <section
          aria-labelledby="meaning-heading"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            padding: "88px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "22px",
          }}
        >
          <h2
            id="meaning-heading"
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            The meaning
          </h2>
          <p
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "22px",
              lineHeight: 1.6,
              color: "var(--indigo)",
            }}
          >
            {entry.meaningLead}
          </p>
          {entry.meaningParagraphs.map((para, idx) => (
            <p key={idx} style={{ margin: 0 }}>
              {para}
            </p>
          ))}
        </section>
      </Reveal>

      {/* In your day */}
      <Reveal>
        <section
          aria-labelledby="today-heading"
          style={{
            maxWidth: "1000px",
            margin: "0 auto",
            padding: "0 24px 88px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          <h2
            id="today-heading"
            className="font-heading"
            style={{
              margin: 0,
              textAlign: "center",
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            In your day
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {entry.inYourDay.map((ex) => (
              <article
                key={ex.title}
                className="interactive-card"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--line-card)",
                  borderRadius: "20px",
                  padding: "32px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "var(--gold-text)",
                  }}
                >
                  {ex.tag}
                </div>
                <h3
                  className="font-heading"
                  style={{
                    margin: "8px 0 12px",
                    fontSize: "24px",
                    lineHeight: 1.3,
                    color: "var(--indigo)",
                  }}
                >
                  {ex.title}
                </h3>
                <p style={{ margin: 0 }}>{ex.text}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Pause and reflect + Interactive Private Journal */}
      <SlokaPrivateJournal slokaId={entry.id} prompt={entry.pausePrompt} />

      {/* Echoes in other scriptures */}
      <Reveal>
        <section
          aria-labelledby="echo-heading"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            padding: "88px 24px 0",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <h2
            id="echo-heading"
            className="font-heading"
            style={{
              margin: "0 0 12px",
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            Echoes in other scriptures
          </h2>
          {entry.echoes.map((echo, idx) => (
            <div
              key={echo.source}
              style={{
                padding: "20px 0",
                borderBottom:
                  idx === entry.echoes.length - 1
                    ? "none"
                    : "1px solid var(--line-soft)",
              }}
            >
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 700,
                  color: "var(--gold-text)",
                }}
              >
                {echo.source}
              </div>
              {echo.sanskrit && (
                <div
                  lang="sa"
                  className="font-sanskrit"
                  style={{ fontSize: "23px", color: "var(--indigo)" }}
                >
                  {echo.sanskrit}
                </div>
              )}
              <div>{echo.meaning}</div>
            </div>
          ))}
        </section>
      </Reveal>

      {/* FAQs */}
      <Reveal>
        <section
          aria-labelledby="faq-heading"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            padding: "88px 24px 0",
          }}
        >
          <h2
            id="faq-heading"
            className="font-heading"
            style={{
              margin: "0 0 16px",
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            Seekers ask
          </h2>
          {entry.faqs.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              style={{
                borderBottom: "1px solid var(--line-soft)",
                padding: "18px 0",
              }}
            >
              <summary
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "16px",
                  fontWeight: 700,
                  color: "var(--indigo)",
                  minHeight: "32px",
                }}
              >
                <span>{faq.question}</span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <p style={{ margin: "10px 0 0" }}>{faq.answer}</p>
            </details>
          ))}
        </section>
      </Reveal>

      {/* Related references */}
      {entry.relatedRefs.length > 0 && (
        <section
          aria-labelledby="related-heading"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            padding: "64px 24px 0",
          }}
        >
          <h2
            id="related-heading"
            className="font-heading"
            style={{
              margin: "0 0 12px",
              fontSize: "26px",
              color: "var(--indigo)",
            }}
          >
            Further reading in the Gita
          </h2>
          <ul style={{ margin: 0, paddingLeft: "20px" }}>
            {entry.relatedRefs.map((ref) => (
              <li key={ref.label} style={{ marginBottom: "6px" }}>
                {isPublishedTarget(ref.href) ? (
                  <Link href={ref.href} style={{ textDecoration: "underline" }}>
                    {ref.label}
                  </Link>
                ) : (
                  <span style={{ color: "var(--ink-body)" }}>{ref.label}</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Previous / Chapter Hub / Next Navigation */}
      <nav
        aria-label="Verses"
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          padding: "56px 24px 88px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "12px",
          fontWeight: 700,
        }}
      >
        {prevHref && entry.prevLink ? (
          <Link
            href={prevHref}
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              border: "1px solid var(--gold-border)",
              borderRadius: "999px",
            }}
          >
            {entry.prevLink.label}
          </Link>
        ) : (
          <span />
        )}

        <Link
          href={entry.chapterHubLink.href}
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "48px",
            padding: "0 22px",
            border: "1px solid var(--gold-border)",
            borderRadius: "999px",
          }}
        >
          {entry.chapterHubLink.label}
        </Link>

        {nextHref && entry.nextLink ? (
          <Link
            href={nextHref}
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              border: "1px solid var(--gold-border)",
              borderRadius: "999px",
            }}
          >
            {entry.nextLink.label}
          </Link>
        ) : entry.urlPath !== "/bhagavad-gita/chapter-2/sloka-47" ? (
          <Link
            href="/bhagavad-gita/chapter-2/sloka-47"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              border: "1px solid var(--gold-border)",
              borderRadius: "999px",
            }}
          >
            Featured: Gita 2.47 →
          </Link>
        ) : (
          <Link
            href="/bhagavad-gita/chapter-3"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              border: "1px solid var(--gold-border)",
              borderRadius: "999px",
            }}
          >
            Chapter 3 · Karma Yoga →
          </Link>
        )}
      </nav>
    </>
  );
}
