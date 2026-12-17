import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "@/components/LegalShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing reading, intellectual property, acceptable use and educational content on ProjectPranava.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  const clauses = [
    {
      title: "Who may use the site.",
      body: "Anyone may read the open articles and verse studies on projectpranava.com for personal learning and contemplation.",
    },
    {
      title: "Acceptable use.",
      body: "Do not break the law, disrupt site availability, scrape content in bulk for automated republication, or misuse contact channels for spam or abuse.",
    },
    {
      title: "Our content and intellectual property.",
      body: `Our original explanations, articles, editorial illustrations, design and logo belong to ${SITE_CONFIG.legalName} or its licensors. You may share short extracts with proper attribution and a link back to the page. Do not republish whole pages without written permission. Ancient scriptural Sanskrit verses themselves belong to the shared heritage of humanity and are not claimed by us.`,
    },
    {
      title: "Local device notes.",
      body: "Bookmarks and private reflection notes entered on verse pages are stored strictly in your own browser storage and remain solely under your control.",
    },
    {
      title: "Corrections and accuracy.",
      body: `While we carefully verify translations and Puranic references, errors can occur. You can report any inaccuracy to ${SITE_CONFIG.contactEmail} for editorial review.`,
    },
    {
      title: "Links and advertising.",
      body: "We are not responsible for external third-party websites or for products and services shown by advertising partners.",
    },
    {
      title: "Liability.",
      body: "The site is provided on an as-is basis for educational and spiritual reading. As far as the law allows, we are not liable for indirect loss arising from its use.",
    },
    {
      title: "Governing law.",
      body: `Indian law applies. Courts at ${SITE_CONFIG.jurisdictionCity} have jurisdiction, subject to your applicable statutory consumer rights.`,
    },
    {
      title: "Changes to these terms.",
      body: "We may update these terms from time to time. Continued use after an update means you accept the revised terms.",
    },
  ];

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
              name: "Terms of Use",
              item: `${SITE_CONFIG.url}/terms`,
            },
          ],
        }}
      />

      <LegalShell
        title="Terms of Use"
        effectiveDate={SITE_CONFIG.effectiveDate}
      >
        <p style={{ margin: 0 }}>
          By reading or using <strong>projectpranava.com</strong>, you agree to
          the following terms.
        </p>

        <ol
          style={{
            margin: 0,
            paddingLeft: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          {clauses.map((c) => (
            <li key={c.title}>
              <strong style={{ color: "var(--indigo)" }}>{c.title}</strong>{" "}
              {c.body}
            </li>
          ))}
        </ol>
        <p style={{ margin: 0 }}>
          These terms should be read together with our{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>
            Privacy &amp; Cookie Policy
          </Link>{" "}
          and{" "}
          <Link href="/disclaimer" style={{ textDecoration: "underline" }}>
            Disclaimer
          </Link>
          .
        </p>
      </LegalShell>
    </>
  );
}
