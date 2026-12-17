import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import GitaPathExplorer from "@/components/gita/GitaPathExplorer";
import Reveal from "@/components/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { EDITORIAL_IMAGES } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Shrimad Bhagavad Gita · 18 Chapters & Verse Studies",
  description:
    "Explore all 18 chapters of the Shrimad Bhagavad Gita organised across Karma, Bhakti and Jnana Yoga—plus in-depth Sanskrit verse studies for Chapter 1 and Sloka 2.47.",
  alternates: {
    canonical: "/bhagavad-gita",
  },
  openGraph: {
    title: "Shrimad Bhagavad Gita · 18 Chapters & Verse Studies",
    description:
      "Explore all 18 chapters of the Shrimad Bhagavad Gita organised across Karma, Bhakti and Jnana Yoga.",
    type: "website",
    url: `${SITE_CONFIG.url}/bhagavad-gita`,
    images: [
      {
        url: EDITORIAL_IMAGES.gita.src,
        alt: EDITORIAL_IMAGES.gita.alt,
      },
    ],
  },
};

export default function BhagavadGitaPage() {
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
          ],
        }}
      />

      <section
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          padding: "44px 24px 56px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "18px",
        }}
      >
        <div
          lang="sa"
          className="font-sanskrit"
          style={{
            fontSize: "clamp(30px, 4.4vw, 52px)",
            lineHeight: 1.6,
            color: "var(--gold-text)",
          }}
        >
          श्रीमद्भगवद्गीता
        </div>
        <h1
          className="font-heading"
          style={{
            margin: 0,
            fontSize: "clamp(36px, 5vw, 56px)",
            lineHeight: 1.2,
            color: "var(--indigo)",
          }}
        >
          Shrimad Bhagavad Gita
        </h1>
        <p style={{ margin: 0, maxWidth: "700px", fontSize: "20px" }}>
          Sri Krishna’s counsel to Arjuna, from the Bhishma Parva of the
          Mahabharata, joining deep philosophy with action, devotion and peace.
        </p>
        <div
          style={{
            fontSize: "14px",
            fontWeight: 700,
            color: "var(--gold-text)",
          }}
        >
          18 chapters · 700 slokas
        </div>

        <Reveal style={{ width: "100%", marginTop: "10px" }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16 / 7",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid var(--line-card)",
            }}
          >
            <Image
              src={EDITORIAL_IMAGES.gita.src}
              alt={EDITORIAL_IMAGES.gita.alt}
              fill
              priority
              sizes="(max-width: 880px) 100vw, 880px"
              style={{ objectFit: "cover" }}
            />
          </div>
        </Reveal>
      </section>

      <GitaPathExplorer />

      {/* Editorial Overview of the Bhagavad Gita */}
      <Reveal>
        <section
          aria-labelledby="gita-guide-heading"
          style={{
            maxWidth: "760px",
            margin: "0 auto",
            padding: "16px 24px 88px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <h2
            id="gita-guide-heading"
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            How the eighteen chapters unfold
          </h2>
          <p style={{ margin: 0 }}>
            Set on the battlefield of Kurukshetra just before war begins, the
            Bhagavad Gita opens not with abstract philosophy, but with a human
            crisis. Seeing his own teachers, elders, and kinsmen arrayed on both
            sides, the warrior Arjuna loses his steadiness and asks Sri Krishna
            for clarity on what is right.
          </p>
          <p style={{ margin: 0 }}>
            Classical commentators often view the eighteen chapters as three
            movements of six chapters each. The first six chapters examine{" "}
            <strong>Karma Yoga</strong>—understanding who we truly are, doing
            our duty without anxiety over outcomes, and training the restless
            mind through meditation. The middle six chapters turn toward{" "}
            <strong>Bhakti Yoga</strong>—recognising the sacred presence in
            nature, daily work, and loving devotion. The final six chapters
            unfold <strong>Jnana Yoga</strong>—discernment between the field of
            experience and the conscious witness, the interplay of the three
            gunas, and wholehearted surrender.
          </p>
          <p style={{ margin: 0 }}>
            Rather than asking readers to abandon daily responsibilities, the
            Gita teaches how to act within family, study, and society with
            clear judgement and inner steadiness. You can begin with the{" "}
            <Link
              href="/bhagavad-gita/chapter-1"
              style={{ textDecoration: "underline" }}
            >
              opening dialogue of Chapter 1
            </Link>{" "}
            or turn straight to{" "}
            <Link
              href="/bhagavad-gita/chapter-2/sloka-47"
              style={{ textDecoration: "underline" }}
            >
              Bhagavad Gita 2.47 on selfless action
            </Link>
            .
          </p>
        </section>
      </Reveal>

      <section
        aria-labelledby="begin-heading"
        style={{
          background: "var(--indigo)",
          color: "var(--bg-cream)",
          padding: "72px 24px",
          textAlign: "center",
        }}
      >
        <h2
          id="begin-heading"
          className="font-heading"
          style={{ margin: 0, fontSize: "34px", lineHeight: 1.3 }}
        >
          Not sure where to begin?
        </h2>
        <p style={{ margin: "8px 0 28px", color: "var(--gold-light)" }}>
          Start with a verse study.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            fontSize: "15px",
            fontWeight: 700,
          }}
        >
          <Link
            href="/bhagavad-gita/chapter-2/sloka-47"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              borderRadius: "999px",
              background: "var(--bg-cream)",
              color: "var(--indigo)",
            }}
          >
            2.47 · Action
          </Link>
          <Link
            href="/bhagavad-gita/chapter-1/sloka-1"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              borderRadius: "999px",
              border: "1px solid var(--gold-border)",
              color: "var(--bg-cream)",
            }}
          >
            1.1 · Kurukshetra
          </Link>
          <Link
            href="/bhagavad-gita/chapter-1/sloka-2"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              borderRadius: "999px",
              border: "1px solid var(--gold-border)",
              color: "var(--bg-cream)",
            }}
          >
            1.2 · Approaching the Guru
          </Link>
          <Link
            href="/bhagavad-gita/chapter-1/sloka-3"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "48px",
              padding: "0 22px",
              borderRadius: "999px",
              border: "1px solid var(--gold-border)",
              color: "var(--bg-cream)",
            }}
          >
            1.3 · Speech with an edge
          </Link>
        </div>
      </section>
    </>
  );
}
