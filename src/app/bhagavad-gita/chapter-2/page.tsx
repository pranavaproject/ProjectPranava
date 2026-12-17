import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { SoundWaveLeft, SoundWaveRight } from "@/components/SoundWaves";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSlokasByChapter } from "@/data/slokas";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Bhagavad Gita Chapter 2 · Sankhya Yoga",
  description:
    "Explore Bhagavad Gita Chapter 2 (Sankhya Yoga)—the foundations of the eternal Self, equanimity and Nishkama Karma Yoga, featuring Sloka 2.47.",
  alternates: {
    canonical: "/bhagavad-gita/chapter-2",
  },
};

const CHAPTER_2_PILLARS = [
  {
    range: "Verses 2.1 – 2.10",
    title: "From confusion to discipleship",
    text: "Seeing Arjuna overwhelmed by sorrow, Krishna first challenges his paralysis and then listens as Arjuna humbly asks to be instructed as a student (2.7: sishyas te 'ham).",
  },
  {
    range: "Verses 2.11 – 2.38",
    title: "The imperishable Atman",
    text: "Krishna introduces the bedrock distinction between the changing body and the unchanging Self (Atman), inviting courage and freedom from grief over passing forms.",
  },
  {
    range: "Verses 2.39 – 2.53",
    title: "Nishkama Karma Yoga",
    text: "Anchored in Verse 2.47, Krishna teaches wholehearted action without clinging to results, defining yoga itself as equanimity (samatvam yoga uchyate) and skill in action.",
  },
  {
    range: "Verses 2.54 – 2.72",
    title: "The portrait of Sthitaprajna",
    text: "Answering Arjuna's practical question—how does a person of steady wisdom walk, speak, and sit?—Krishna closes with the calm mastery of senses and peace like an ocean receiving rivers.",
  },
];

export default function ChapterTwoPage() {
  const slokas = getSlokasByChapter(2);

  return (
    <>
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
              name: "Chapter 2",
              item: `${SITE_CONFIG.url}/bhagavad-gita/chapter-2`,
            },
          ],
        }}
      />

      <section
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "40px 24px 64px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "24px",
        }}
      >
        <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
          <Link href="/bhagavad-gita">Bhagavad Gita</Link> &nbsp;/&nbsp; Chapter 2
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
          <SoundWaveLeft height={220} />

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
              Chapter 2 · 72 slokas
            </div>
            <div
              lang="sa"
              className="font-sanskrit"
              style={{
                fontSize: "clamp(30px, 4.4vw, 52px)",
                lineHeight: 1.6,
                color: "var(--indigo)",
              }}
            >
              साङ्ख्ययोगः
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
              Sankhya Yoga
            </h1>
            <div style={{ fontSize: "20px", color: "var(--ink-muted)" }}>
              Analytical Knowledge &amp; Steady Wisdom
            </div>
          </div>

          <SoundWaveRight height={220} />
        </div>

        <div
          style={{ width: "64px", height: "1px", background: "var(--gold-border)" }}
        />

        <p style={{ margin: 0, maxWidth: "680px", fontSize: "20px" }}>
          In Chapter 2, Arjuna asks Krishna to teach him as a disciple. Krishna
          begins his instruction with the immortality of the Self, equanimity in
          action, and the portrait of a steady mind (Sthitaprajna).
        </p>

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
            sizes="(max-width: 820px) 100vw, 820px"
            style={{ objectFit: "cover" }}
          />
        </div>
      </section>

      {/* Four Pillars of Chapter 2 */}
      <Reveal>
        <section
          aria-labelledby="pillars-ch2-heading"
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
                id="pillars-ch2-heading"
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: "34px",
                  lineHeight: 1.3,
                  color: "var(--indigo)",
                }}
              >
                The four teachings of Sankhya Yoga
              </h2>
              <p style={{ margin: "6px 0 0", color: "var(--ink-muted)" }}>
                Often called the summary of the entire Bhagavad Gita, Chapter 2
                lays down every core principle that later chapters expand.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "18px",
              }}
            >
              {CHAPTER_2_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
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
                    {pillar.range}
                  </div>
                  <h3
                    className="font-heading"
                    style={{
                      margin: 0,
                      fontSize: "23px",
                      color: "var(--indigo)",
                    }}
                  >
                    {pillar.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: "16px" }}>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Featured Study: Gita 2.47 */}
      <Reveal>
        <section
          aria-labelledby="featured-ch2-heading"
          style={{ padding: "80px 24px 24px" }}
        >
          <div
            style={{
              maxWidth: "820px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div style={{ textAlign: "center" }}>
              <h2
                id="featured-ch2-heading"
                className="font-heading"
                style={{
                  margin: 0,
                  fontSize: "34px",
                  lineHeight: 1.3,
                  color: "var(--indigo)",
                }}
              >
                Heart of Chapter 2 · Sloka 2.47
              </h2>
              <p style={{ margin: "6px 0 0", color: "var(--ink-muted)" }}>
                Read the full four-quarter Sanskrit breakdown, meaning, everyday
                examples and questions for Bhagavad Gita 2.47.
              </p>
            </div>

            {slokas.map((s) => (
              <Link
                key={s.id}
                href={s.urlPath}
                className="interactive-card"
                style={{
                  display: "block",
                  textAlign: "center",
                  background: "var(--bg-card)",
                  border: "1px solid var(--line-card)",
                  borderRadius: "24px",
                  padding: "40px 32px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "var(--gold-text)",
                  }}
                >
                  Bhagavad Gita 2.{s.slokaNumber}
                </span>
                <span
                  lang="sa"
                  className="font-sanskrit"
                  style={{
                    display: "block",
                    fontSize: "clamp(24px, 3.2vw, 32px)",
                    lineHeight: 1.85,
                    color: "var(--indigo)",
                    marginTop: "12px",
                    whiteSpace: "pre-line",
                  }}
                >
                  {s.sanskrit}
                </span>
                <span
                  className="font-heading"
                  style={{
                    display: "block",
                    fontSize: "26px",
                    color: "var(--indigo)",
                    marginTop: "14px",
                  }}
                >
                  {s.heading}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: "17px",
                    marginTop: "8px",
                    color: "var(--ink-body)",
                  }}
                >
                  {s.translation}
                </span>
                <span
                  className="interactive-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    marginTop: "20px",
                    minHeight: "46px",
                    padding: "0 24px",
                    borderRadius: "999px",
                    background: "var(--indigo)",
                    color: "var(--bg-cream)",
                    fontSize: "14px",
                    fontWeight: 700,
                  }}
                >
                  Open full study →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <nav
        aria-label="Chapter navigation"
        style={{
          maxWidth: "820px",
          margin: "0 auto",
          padding: "56px 24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: "12px",
          fontWeight: 700,
        }}
      >
        <Link
          href="/bhagavad-gita/chapter-1"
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
          ← Chapter 1 · Arjuna Vishada Yoga
        </Link>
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
      </nav>
    </>
  );
}
