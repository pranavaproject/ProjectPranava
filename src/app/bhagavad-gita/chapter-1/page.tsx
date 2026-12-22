import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ChapterMovements from "@/components/gita/ChapterMovements";
import Reveal from "@/components/Reveal";
import { SoundWaveLeft, SoundWaveRight } from "@/components/SoundWaves";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSlokasByChapter } from "@/data/slokas";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Bhagavad Gita Chapter 1 · Arjuna Vishada Yoga",
  description:
    "Explore Bhagavad Gita Chapter 1 (Arjuna Vishada Yoga) across four dramatic movements, with full Sanskrit, word meanings and insights for all 47 slokas (1.1 to 1.47).",
  alternates: {
    canonical: "/bhagavad-gita/chapter-1",
  },
};

export default function ChapterOnePage() {
  const slokas = getSlokasByChapter(1);
  const publishedNumbers = slokas.map((s) => s.slokaNumber);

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
              name: "Chapter 1",
              item: `${SITE_CONFIG.url}/bhagavad-gita/chapter-1`,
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
          <Link href="/bhagavad-gita">Bhagavad Gita</Link> &nbsp;/&nbsp; Chapter 1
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
              Chapter 1 · 47 slokas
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
              अर्जुनविषादयोगः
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
              Arjuna Vishada Yoga
            </h1>
            <div style={{ fontSize: "20px", color: "var(--ink-muted)" }}>
              The Yoga of Arjuna’s Dejection
            </div>
          </div>

          <SoundWaveRight height={220} />
        </div>

        <div
          style={{ width: "64px", height: "1px", background: "var(--gold-border)" }}
        />

        <p style={{ margin: 0, maxWidth: "680px", fontSize: "20px" }}>
          Standing between two armies at Kurukshetra, Arjuna is overwhelmed by
          grief and moral confusion. His crisis opens the door to Krishna’s
          teaching.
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

      <ChapterMovements publishedSlokas={publishedNumbers} />

      {/* Published Sloka Studies 1.1–1.47 */}
      <Reveal>
        <section
          aria-labelledby="published-ch1-heading"
          style={{
            maxWidth: "820px",
            margin: "0 auto",
            padding: "80px 24px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <h2
              id="published-ch1-heading"
              className="font-heading"
              style={{
                margin: 0,
                fontSize: "34px",
                lineHeight: 1.3,
                color: "var(--indigo)",
              }}
            >
              Published Verse Studies (1.1 – {slokas.length})
            </h2>
            <p style={{ margin: "6px 0 0", color: "var(--ink-muted)" }}>
              Read all {slokas.length} verses of Chapter 1 in full with Sanskrit,
              word meanings and reflections.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {slokas.map((s) => (
              <Link
                key={s.id}
                href={s.urlPath}
                className="interactive-card"
                style={{
                  display: "block",
                  background: "var(--bg-card)",
                  border: "1px solid var(--line-card)",
                  borderRadius: "20px",
                  padding: "26px 28px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--gold-text)",
                    }}
                  >
                    Bhagavad Gita 1.{s.slokaNumber}
                  </span>
                  <span style={{ fontSize: "13px", color: "var(--ink-muted)" }}>
                    Full study →
                  </span>
                </div>
                <h3
                  className="font-heading"
                  style={{
                    margin: "0 0 8px",
                    fontSize: "24px",
                    color: "var(--indigo)",
                  }}
                >
                  {s.heading}
                </h3>
                <p style={{ margin: 0, fontSize: "16px", color: "var(--ink-body)" }}>
                  {s.translation}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section
          aria-labelledby="open-heading"
          style={{
            maxWidth: "760px",
            margin: "0 auto",
            padding: "88px 24px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <h2
            id="open-heading"
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            How the Gita opens
          </h2>
          <p
            lang="sa"
            className="font-sanskrit"
            style={{
              margin: 0,
              fontSize: "clamp(23px, 2.8vw, 31px)",
              lineHeight: 1.9,
              color: "var(--indigo)",
            }}
          >
            धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः ।
            <br />
            मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥ १-१ ॥
          </p>
          <p style={{ margin: 0, maxWidth: "600px" }}>
            Dhritarashtra asks: “Sanjaya, gathered on the field of dharma, at
            Kurukshetra, eager to fight, what did my sons and the sons of Pandu
            do?”
          </p>
        </section>
      </Reveal>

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
          Core insight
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
          Honest recognition of inner conflict is the doorway to spiritual wisdom.
        </p>
      </section>

      <nav
        aria-label="Continue reading"
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "72px 24px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        <Link
          href="/bhagavad-gita/chapter-2/sloka-47"
          className="interactive-card"
          style={{
            display: "block",
            background: "var(--bg-card)",
            border: "1px solid var(--line-card)",
            borderRadius: "20px",
            padding: "28px 32px",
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
            Full study available
          </span>
          <span
            className="font-heading"
            style={{
              display: "block",
              fontSize: "24px",
              lineHeight: 1.4,
              marginTop: "8px",
            }}
          >
            Gita 2.47: Your right is to action alone →
          </span>
        </Link>

        <Link
          href="/bhagavad-gita/chapter-2"
          className="interactive-card"
          style={{
            display: "block",
            background: "var(--bg-card)",
            border: "1px solid var(--line-card)",
            borderRadius: "20px",
            padding: "28px 32px",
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
            Next chapter
          </span>
          <span
            className="font-heading"
            style={{
              display: "block",
              fontSize: "24px",
              lineHeight: 1.4,
              marginTop: "8px",
            }}
          >
            Chapter 2: Sankhya Yoga →
          </span>
        </Link>
      </nav>
    </>
  );
}
