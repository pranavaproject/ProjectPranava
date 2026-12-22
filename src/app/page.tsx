import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AwakenInteractive from "@/components/AwakenInteractive";
import HeroPranavaInteractive from "@/components/HeroPranavaInteractive";
import Reveal from "@/components/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_POSTS } from "@/data/blogs";
import { HOME_FAQS, LIBRARY_DOORS } from "@/data/gita";
import { SLOKAS } from "@/data/slokas";
import { EDITORIAL_IMAGES, getBlogIllustration } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: "ProjectPranava | Bhagavad Gita Studies & Sacred Stories",
  },
  description:
    "Read the Shrimad Bhagavad Gita and sacred Puranic stories of Bharat—original Sanskrit verses, IAST transliteration, four-quarter word meanings, practical reflections, and essays.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "ProjectPranava | Bhagavad Gita Studies & Sacred Stories",
    description:
      "Read the Shrimad Bhagavad Gita and sacred Puranic stories of Bharat—original Sanskrit verses, IAST transliteration, four-quarter word meanings, practical reflections, and essays.",
    type: "website",
    url: SITE_CONFIG.url,
    images: [
      {
        url: EDITORIAL_IMAGES.gita.src,
        alt: EDITORIAL_IMAGES.gita.alt,
      },
    ],
  },
};

export default function HomePage() {
  const ch1Slokas = SLOKAS.filter((s) => s.chapter === 1).slice(0, 5);
  const featuredBlogs = BLOG_POSTS.slice(0, 6);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          description:
            "Spiritual wisdom of Bharat—Bhagavad Gita chapter guides and verse studies with Sanskrit, word-by-word meanings, practical reflections and Puranic stories.",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
          email: SITE_CONFIG.contactEmail,
          logo: `${SITE_CONFIG.url}/images/brand/pranava-emblem.png`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }}
      />

      {/* Animated & Interactive Hero */}
      <HeroPranavaInteractive slokas={SLOKAS} blogs={BLOG_POSTS} />

      {/* Listen — Live Library Doorways */}
      <section
        aria-labelledby="listen-heading"
        style={{ background: "var(--bg-sand)", padding: "80px 24px" }}
      >
        <Reveal>
          <div
            style={{
              maxWidth: "920px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <h2
                id="listen-heading"
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: "40px",
                  lineHeight: 1.3,
                  color: "var(--indigo)",
                }}
              >
                Listen
              </h2>
              <p style={{ margin: "4px 0 0", color: "var(--ink-muted)" }}>
                Enter the library through verses of the Bhagavad Gita or the
                sacred stories of Bharat.
              </p>
            </div>

            <div
              style={{
                background: "var(--bg-card)",
                borderRadius: "20px",
                padding: "4px 28px",
                border: "1px solid var(--line-card)",
              }}
            >
              {LIBRARY_DOORS.map((door, idx) => (
                <Link
                  key={door.href}
                  href={door.href}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "8px 24px",
                    padding: "24px 0",
                    borderBottom:
                      idx === LIBRARY_DOORS.length - 1
                        ? "none"
                        : "1px solid var(--line-row)",
                  }}
                >
                  <span
                    lang="sa"
                    className="font-sanskrit"
                    style={{
                      flex: "0 0 180px",
                      fontSize: "24px",
                      color: "var(--gold-text)",
                    }}
                  >
                    {door.sanskrit}
                  </span>
                  <span style={{ flex: "1 1 280px" }}>
                    <span
                      className="font-heading"
                      style={{
                        display: "block",
                        fontSize: "25px",
                        color: "var(--indigo)",
                      }}
                    >
                      {door.title}
                    </span>
                    <span
                      style={{
                        display: "block",
                        fontSize: "15px",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {door.subtitle}
                    </span>
                  </span>
                  <span
                    className="interactive-pill"
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      padding: "6px 16px",
                      borderRadius: "999px",
                      background:
                        idx === 0 ? "var(--indigo)" : "var(--bg-sand)",
                      color:
                        idx === 0 ? "var(--bg-cream)" : "var(--indigo)",
                    }}
                  >
                    {door.badge} →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Inquire — Illustrated Featured Verse + Chapter 1 Studies + FAQs */}
      <section
        aria-labelledby="inquire-heading"
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "88px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        <Reveal>
          <div style={{ textAlign: "center" }}>
            <h2
              id="inquire-heading"
              className="font-heading"
              style={{
                margin: 0,
                fontSize: "40px",
                lineHeight: 1.3,
                color: "var(--indigo)",
              }}
            >
              Inquire
            </h2>
            <p style={{ margin: "4px 0 0", color: "var(--ink-muted)" }}>
              Go deep into a single verse.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <Link
            href="/bhagavad-gita/chapter-2/sloka-47"
            className="interactive-card"
            style={{
              display: "block",
              overflow: "hidden",
              background: "var(--bg-card)",
              border: "1px solid var(--line-card)",
              borderRadius: "24px",
            }}
          >
            <div style={{ position: "relative", width: "100%", aspectRatio: "16 / 7" }}>
              <Image
                src={EDITORIAL_IMAGES.gita.src}
                alt={EDITORIAL_IMAGES.gita.alt}
                fill
                sizes="(max-width: 860px) 100vw, 860px"
                style={{ objectFit: "cover", objectPosition: "center" }}
              />
            </div>
            <div style={{ padding: "34px 32px", textAlign: "center" }}>
              <span
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--gold-text)",
                }}
              >
                Bhagavad Gita 2.47 · Featured Study
              </span>
              <span
                lang="sa"
                className="font-sanskrit"
                style={{
                  display: "block",
                  fontSize: "clamp(24px, 3.2vw, 30px)",
                  lineHeight: 1.8,
                  color: "var(--indigo)",
                  marginTop: "10px",
                }}
              >
                कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: "20px",
                  marginTop: "8px",
                  color: "var(--ink-body)",
                }}
              >
                Your right is to action alone, never to its fruits.
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  fontSize: "15px",
                  fontWeight: 700,
                  marginTop: "20px",
                  padding: "8px 20px",
                  borderRadius: "999px",
                  background: "var(--bg-sand)",
                  color: "var(--indigo)",
                }}
              >
                Explore word meanings, examples &amp; FAQs →
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Chapter 1 Published Verses */}
        <Reveal delayMs={120}>
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--line-card)",
              borderRadius: "20px",
              padding: "24px 28px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "baseline",
                gap: "8px",
                marginBottom: "14px",
              }}
            >
              <h3
                className="font-heading"
                style={{ margin: 0, fontSize: "24px", color: "var(--indigo)" }}
              >
                Chapter 1 · Opening Verse Studies (1.1 – 1.5)
              </h3>
              <Link
                href="/bhagavad-gita/chapter-1"
                style={{ fontSize: "14px", fontWeight: 700 }}
              >
                Open all 47 slokas →
              </Link>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {ch1Slokas.map((s, idx) => (
                <Link
                  key={s.id}
                  href={s.urlPath}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    gap: "6px 16px",
                    padding: "13px 8px",
                    borderRadius: "10px",
                    borderBottom:
                      idx === ch1Slokas.length - 1
                        ? "none"
                        : "1px solid var(--line-row)",
                  }}
                >
                  <span style={{ fontWeight: 700, color: "var(--gold-text)" }}>
                    Gita 1.{s.slokaNumber}
                  </span>
                  <span
                    className="font-heading"
                    style={{
                      flex: "1 1 240px",
                      fontSize: "19px",
                      color: "var(--indigo)",
                    }}
                  >
                    {s.heading}
                  </span>
                  <span style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
                    Read study →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={140}>
          <div>
            {HOME_FAQS.map((faq, idx) => (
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
          </div>
        </Reveal>
      </section>

      {/* Sacred Stories & Articles with Bespoke Illustrations */}
      <section
        aria-labelledby="stories-heading"
        style={{ background: "var(--bg-sand)", padding: "80px 24px" }}
      >
        <div
          style={{
            maxWidth: "1060px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "32px",
          }}
        >
          <Reveal>
            <div style={{ textAlign: "center" }}>
              <h2
                id="stories-heading"
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: "40px",
                  lineHeight: 1.3,
                  color: "var(--indigo)",
                }}
              >
                Sacred Stories &amp; Reflections
              </h2>
              <p style={{ margin: "4px 0 0", color: "var(--ink-muted)" }}>
                Original essays on deities, traditions and how timeless wisdom
                meets daily life.
              </p>
            </div>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "22px",
            }}
          >
            {featuredBlogs.map((post, idx) => {
              const art = getBlogIllustration(post.slug);
              return (
                <Reveal key={post.slug} delayMs={(idx % 3) * 70}>
                  <Link
                    href={post.urlPath}
                    className="interactive-card"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--line-card)",
                      borderRadius: "20px",
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                      height: "100%",
                    }}
                  >
                    <div
                      style={{
                        position: "relative",
                        width: "100%",
                        aspectRatio: "16 / 9",
                        borderBottom: "1px solid var(--line-row)",
                      }}
                    >
                      <Image
                        src={art.src}
                        alt={art.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 340px"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div
                      style={{
                        padding: "22px 24px 26px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        flex: 1,
                      }}
                    >
                      <span
                        style={{
                          fontSize: "13px",
                          fontWeight: 700,
                          color: "var(--gold-text)",
                        }}
                      >
                        {post.category}
                      </span>
                      <h3
                        className="font-heading"
                        style={{
                          margin: 0,
                          fontSize: "23px",
                          lineHeight: 1.3,
                          color: "var(--indigo)",
                        }}
                      >
                        {post.title}
                      </h3>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "15px",
                          color: "var(--ink-body)",
                          flex: 1,
                        }}
                      >
                        {post.excerpt}
                      </p>
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 700,
                          color: "var(--indigo)",
                          marginTop: "6px",
                        }}
                      >
                        Read article ·{" "}
                        {Math.max(4, Math.round(post.wordCount / 180))} min →
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div style={{ textAlign: "center" }}>
            <Link
              href="/blog"
              className="interactive-pill"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                padding: "0 28px",
                borderRadius: "999px",
                background: "var(--indigo)",
                color: "var(--bg-cream)",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              Browse all {BLOG_POSTS.length} stories →
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Awaken Section */}
      <AwakenInteractive />

      {/* Editorial Transparency & Reader Trust */}
      <section
        aria-labelledby="editorial-trust-heading"
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "64px 24px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <div
          style={{
            fontSize: "13px",
            fontWeight: 700,
            color: "var(--gold-text)",
          }}
        >
          Independent Educational Publication
        </div>
        <h2
          id="editorial-trust-heading"
          className="font-heading"
          style={{
            margin: 0,
            fontSize: "28px",
            lineHeight: 1.3,
            color: "var(--indigo)",
          }}
        >
          Researched, clearly written, and open to every reader
        </h2>
        <p style={{ margin: 0, maxWidth: "660px", fontSize: "16px", color: "var(--ink-body)" }}>
          Every verse study and sacred story on ProjectPranava is reviewed by
          our editorial desk against classical Sanskrit and regional Puranic
          sources, with zero sign-in walls. Read our{" "}
          <Link href="/about" style={{ textDecoration: "underline" }}>
            About &amp; Editorial Standards
          </Link>
          ,{" "}
          <Link href="/disclaimer" style={{ textDecoration: "underline" }}>
            Disclaimer
          </Link>
          , or{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>
            Contact us
          </Link>{" "}
          with corrections.
        </p>
      </section>
    </>
  );
}
