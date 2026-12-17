import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import Reveal from "@/components/Reveal";
import { SoundWaveLeft, SoundWaveRight } from "@/components/SoundWaves";
import { JsonLd } from "@/components/seo/JsonLd";
import { GITA_CHAPTERS } from "@/data/gita";
import {
  getChapterGuideBySlug,
  GITA_CHAPTER_GUIDES,
} from "@/data/gita-chapters";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

interface ChapterGuidePageProps {
  params: Promise<{ chapter: string }>;
}

export function generateStaticParams() {
  return GITA_CHAPTER_GUIDES.map((ch) => ({ chapter: ch.slug }));
}

export async function generateMetadata({
  params,
}: ChapterGuidePageProps): Promise<Metadata> {
  const { chapter } = await params;
  const guide = getChapterGuideBySlug(chapter);
  if (!guide) return {};

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: guide.urlPath,
    },
    openGraph: {
      title: guide.metaTitle,
      description: guide.metaDescription,
      type: "article",
      url: `${SITE_CONFIG.url}${guide.urlPath}`,
      images: [
        {
          url: EDITORIAL_IMAGES.gita.src,
          alt: EDITORIAL_IMAGES.gita.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: [EDITORIAL_IMAGES.gita.src],
    },
  };
}

export default async function ChapterGuidePage({
  params,
}: ChapterGuidePageProps) {
  const { chapter } = await params;
  const guide = getChapterGuideBySlug(chapter);
  if (!guide) notFound();

  const prevChapter = GITA_CHAPTERS.find((c) => c.number === guide.number - 1);
  const nextChapter = GITA_CHAPTERS.find((c) => c.number === guide.number + 1);

  return (
    <>
      <ReadingProgressBar />

      <JsonLd
        data={{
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
              name: `Chapter ${guide.number}`,
              item: `${SITE_CONFIG.url}${guide.urlPath}`,
            },
          ],
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `Bhagavad Gita Chapter ${guide.number}: ${guide.title}`,
          description: guide.metaDescription,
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
          mainEntityOfPage: `${SITE_CONFIG.url}${guide.urlPath}`,
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />

      <section
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "40px 24px 56px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "24px",
        }}
      >
        <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
          <Link href="/bhagavad-gita">Bhagavad Gita</Link> &nbsp;/&nbsp; Chapter{" "}
          {guide.number}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
            width: "100%",
          }}
        >
          <SoundWaveLeft height={210} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              minWidth: 0,
            }}
          >
            <div
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "var(--gold-text)",
              }}
            >
              Chapter {guide.number} · {guide.yogaPath} · {guide.slokaCount}{" "}
              slokas
            </div>
            <div
              lang="sa"
              className="font-sanskrit"
              style={{
                fontSize: "clamp(28px, 4.2vw, 48px)",
                lineHeight: 1.6,
                color: "var(--indigo)",
              }}
            >
              {guide.sanskrit}
            </div>
            <h1
              className="font-heading"
              style={{
                margin: 0,
                fontSize: "clamp(32px, 4vw, 48px)",
                lineHeight: 1.2,
                color: "var(--indigo)",
              }}
            >
              {guide.title}
            </h1>
            <div style={{ fontSize: "20px", color: "var(--ink-muted)" }}>
              {guide.englishSubtitle}
            </div>
          </div>

          <SoundWaveRight height={210} />
        </div>

        <div
          style={{
            width: "64px",
            height: "1px",
            background: "var(--gold-border)",
          }}
        />

        <p style={{ margin: 0, maxWidth: "680px", fontSize: "20px" }}>
          {guide.leadSummary}
        </p>

        <div style={{ fontSize: "13px", color: "var(--gold-text)" }}>
          Reviewed by {SITE_CONFIG.editorialCredit} · Updated{" "}
          {SITE_CONFIG.effectiveDate}
        </div>

        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "820px",
            aspectRatio: "16 / 6.5",
            borderRadius: "22px",
            overflow: "hidden",
            border: "1px solid var(--line-card)",
          }}
        >
          <Image
            src={EDITORIAL_IMAGES.gita.src}
            alt={EDITORIAL_IMAGES.gita.alt}
            fill
            priority
            sizes="(max-width: 820px) 100vw, 820px"
            style={{ objectFit: "cover" }}
          />
        </div>
      </section>

      {/* Core Teachings Grid */}
      <Reveal>
        <section
          aria-labelledby={`teachings-ch${guide.number}-heading`}
          style={{ background: "var(--bg-sand)", padding: "72px 24px" }}
        >
          <div
            style={{
              maxWidth: "960px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <h2
                id={`teachings-ch${guide.number}-heading`}
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: "34px",
                  lineHeight: 1.3,
                  color: "var(--indigo)",
                }}
              >
                The unfolding teachings of Chapter {guide.number}
              </h2>
              <p style={{ margin: "6px 0 0", color: "var(--ink-muted)" }}>
                Four movements tracing Sri Krishna’s counsel across{" "}
                {guide.slokaCount} verses.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "18px",
              }}
            >
              {guide.keyTeachings.map((item) => (
                <article
                  key={item.title}
                  className="interactive-card"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--line-card)",
                    borderRadius: "20px",
                    padding: "28px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--gold-text)",
                    }}
                  >
                    {item.range}
                  </div>
                  <h3
                    className="font-heading"
                    style={{
                      margin: 0,
                      fontSize: "23px",
                      color: "var(--indigo)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "16px" }}>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Narrative Commentary */}
      <Reveal>
        <section
          aria-labelledby={`story-ch${guide.number}-heading`}
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            padding: "80px 24px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <h2
            id={`story-ch${guide.number}-heading`}
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            How Chapter {guide.number} unfolds
          </h2>
          {guide.narrativeArc.map((para, idx) => (
            <p key={idx} style={{ margin: 0 }}>
              {para}
            </p>
          ))}
        </section>
      </Reveal>

      {/* Key Sanskrit Terms */}
      <Reveal>
        <section
          aria-labelledby={`terms-ch${guide.number}-heading`}
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            padding: "64px 24px 0",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <h2
            id={`terms-ch${guide.number}-heading`}
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "30px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            Key Sanskrit terms to remember
          </h2>
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--line-card)",
              borderRadius: "20px",
              padding: "6px 26px",
            }}
          >
            {guide.sanskritTerms.map((term, idx) => (
              <div
                key={term.transliteration}
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "baseline",
                  gap: "6px 20px",
                  padding: "18px 0",
                  borderBottom:
                    idx === guide.sanskritTerms.length - 1
                      ? "none"
                      : "1px solid var(--line-row)",
                }}
              >
                <span
                  lang="sa"
                  className="font-sanskrit"
                  style={{
                    flex: "0 0 180px",
                    fontSize: "23px",
                    color: "var(--indigo)",
                  }}
                >
                  {term.sanskrit}
                </span>
                <span
                  className="font-sanskrit"
                  style={{
                    flex: "0 0 170px",
                    fontStyle: "italic",
                    color: "var(--gold-text)",
                  }}
                >
                  {term.transliteration}
                </span>
                <span style={{ flex: "1 1 220px" }}>{term.meaning}</span>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* In Your Day */}
      <Reveal>
        <section
          aria-labelledby={`practice-ch${guide.number}-heading`}
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "72px 24px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
          }}
        >
          <h2
            id={`practice-ch${guide.number}-heading`}
            className="font-heading"
            style={{
              margin: 0,
              textAlign: "center",
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            Living Chapter {guide.number} today
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {guide.dailyPractice.map((item) => (
              <article
                key={item.title}
                className="interactive-card"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--line-card)",
                  borderRadius: "20px",
                  padding: "30px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "var(--gold-text)",
                  }}
                >
                  {item.tag}
                </div>
                <h3
                  className="font-heading"
                  style={{
                    margin: "8px 0 10px",
                    fontSize: "24px",
                    lineHeight: 1.3,
                    color: "var(--indigo)",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Core Insight Banner */}
      <section
        aria-label="Core insight"
        style={{
          background: "var(--indigo)",
          color: "var(--bg-cream)",
          padding: "72px 24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--gold-light)",
          }}
        >
          Core insight · Chapter {guide.number}
        </div>
        <p
          className="font-heading"
          style={{
            margin: "12px auto 0",
            maxWidth: "700px",
            fontSize: "clamp(24px, 3vw, 34px)",
            lineHeight: 1.5,
          }}
        >
          {guide.coreInsight}
        </p>
      </section>

      {/* FAQs */}
      <Reveal>
        <section
          aria-labelledby={`faq-ch${guide.number}-heading`}
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            padding: "72px 24px 0",
          }}
        >
          <h2
            id={`faq-ch${guide.number}-heading`}
            className="font-heading"
            style={{
              margin: "0 0 16px",
              fontSize: "32px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            Common questions
          </h2>
          {guide.faqs.map((faq, idx) => (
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

      {/* Chapter Navigation */}
      <nav
        aria-label="Chapter navigation"
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "56px 24px 88px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "12px",
          fontWeight: 700,
        }}
      >
        {prevChapter ? (
          <Link
            href={prevChapter.href}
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
            ← Chapter {prevChapter.number} · {prevChapter.name}
          </Link>
        ) : (
          <span />
        )}

        <Link
          href="/bhagavad-gita"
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
          All 18 Chapters
        </Link>

        {nextChapter ? (
          <Link
            href={nextChapter.href}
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
            Chapter {nextChapter.number} · {nextChapter.name} →
          </Link>
        ) : (
          <Link
            href="/blog"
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
            Explore Sacred Stories →
          </Link>
        )}
      </nav>
    </>
  );
}
