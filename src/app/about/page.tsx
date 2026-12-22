import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "@/components/LegalShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about ProjectPranava—a quiet editorial home to read, study and reflect on the Bhagavad Gita and the sacred spiritual stories of Bharat.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
            {
              "@type": "ListItem",
              position: 2,
              name: "About Us",
              item: `${SITE_CONFIG.url}/about`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About ProjectPranava",
          url: `${SITE_CONFIG.url}/about`,
          description:
            "Learn about ProjectPranava—an independent educational publication sharing Bhagavad Gita studies and Puranic stories.",
        }}
      />

      <LegalShell
        title="About Us"
        subtitle="Where your real answers begin."
      >
        <p style={{ margin: 0 }}>
          ProjectPranava is a quiet, reader-first place to study, listen, and
          reflect on the spiritual wisdom of Bharat. The name comes from{" "}
          <em>Pranava</em>, the sacred sound Om. Our guiding motto is:{" "}
          <strong>Listen. Inquire. Awaken.</strong>
        </p>

        <p style={{ margin: 0 }}>
          Many seekers want guidance from timeless texts such as the Bhagavad
          Gita and the Puranas, yet find classical commentaries difficult to
          navigate on a phone or disconnected from ordinary life at work, home,
          and study. ProjectPranava bridges that gap with clear, unhurried
          reading pages rooted in the source verses.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          What you will find
        </h2>

        <ul
          style={{
            margin: 0,
            paddingLeft: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <li>
            <strong>Bhagavad Gita chapter guides &amp; verse studies:</strong>{" "}
            structured study guides across all{" "}
            <Link href="/bhagavad-gita" style={{ textDecoration: "underline" }}>
              18 chapters
            </Link>{" "}
            plus detailed sloka pages presenting Sanskrit in Devanagari,
            toggleable IAST transliteration, a four-quarter word-by-word
            glossary, scene context, practical daily-life examples, echoes in
            related Upanishads and scriptures, and thoughtful questions—including{" "}
            <Link
              href="/bhagavad-gita/chapter-1"
              style={{ textDecoration: "underline" }}
            >
              Chapter 1 (Slokas 1.1–1.47)
            </Link>{" "}
            and{" "}
            <Link
              href="/bhagavad-gita/chapter-2/sloka-47"
              style={{ textDecoration: "underline" }}
            >
              Chapter 2.47
            </Link>
            .
          </li>
          <li>
            <strong>Sacred stories and essays:</strong> original long-form
            articles exploring the Puranic traditions and symbolism of Ganesha,
            Murugan, Ayyappa, Shiva and Parvati, Vishnu, Brahma, Lakshmi, and
            Devi in our{" "}
            <Link href="/blog" style={{ textDecoration: "underline" }}>
              Sacred Stories library
            </Link>
            .
          </li>
          <li>
            <strong>Calm contemplative tools:</strong> an optional 136.1 Hz Om
            resonance player, personal reading bookmarks, and a private local
            reflection journal stored solely on your own browser.
          </li>
        </ul>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Our editorial standards
        </h2>

        <p style={{ margin: 0 }}>
          We treat every sampradaya and regional tradition with respect. Where
          Sanskrit or Tamil Puranic tellings differ, we say so plainly. We
          separate what an original text states from how teachers and devotees
          have interpreted it over the centuries. All articles and verse studies
          are carefully researched, edited with AI-assisted editorial workflows,
          and reviewed by a human editor before publication.
        </p>

        <p style={{ margin: 0 }}>
          Our primary reference texts include the Mahabharata (Bhishma Parva
          for the Shrimad Bhagavad Gita), principal Upanishads (such as
          Chandogya, Taittiriya, Isha, and Brihadaranyaka), classical Puranas
          (Shiva Purana, Bhagavata Purana, Vishnu Purana, Brahma Vaivarta
          Purana, and Mahabhagavata Purana), and Tamil devotional literature
          including the Kanda Puranam and Thiruvilaiyadal Puranam.
        </p>

        <p style={{ margin: 0 }}>
          ProjectPranava is an independent educational publication, not a
          religious institution, and we do not speak for any temple, math, or
          sampradaya. Reading requires no sign-in or subscription. You can also
          review our{" "}
          <Link href="/disclaimer" style={{ textDecoration: "underline" }}>
            Disclaimer
          </Link>{" "}
          and{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>
            Privacy Policy
          </Link>
          . If you spot a typographical, transliteration, or factual error,
          please write to{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            style={{ textDecoration: "underline" }}
          >
            {SITE_CONFIG.contactEmail}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>
            Contact page
          </Link>
          . We review every correction promptly and update pages with care.
        </p>
      </LegalShell>
    </>
  );
}
