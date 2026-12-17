import type { Metadata } from "next";
import ContactFormClient from "@/components/ContactFormClient";
import LegalShell from "@/components/LegalShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ProjectPranava for general questions, verse or translation corrections, privacy requests and copyright concerns.",
  alternates: {
    canonical: "/contact",
  },
};

const CONTACT_ROWS = [
  {
    topic: "General questions and feedback",
    details: SITE_CONFIG.contactEmail,
  },
  {
    topic: "Corrections to a verse, meaning or story",
    details: `${SITE_CONFIG.contactEmail} (subject: "Correction")`,
  },
  {
    topic: "Privacy requests and complaints",
    details: `${SITE_CONFIG.grievanceOfficer}, ${SITE_CONFIG.contactEmail}`,
  },
  {
    topic: "Copyright concerns",
    details: `${SITE_CONFIG.contactEmail} (subject: "Copyright")`,
  },
];

export default function ContactPage() {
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
              name: "Contact Us",
              item: `${SITE_CONFIG.url}/contact`,
            },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact ProjectPranava",
          url: `${SITE_CONFIG.url}/contact`,
          description:
            "Contact ProjectPranava for general questions, verse corrections, privacy requests, and copyright inquiries.",
        }}
      />

      <LegalShell
        title="Contact Us"
        subtitle="We would be glad to hear from you."
      >
        <p style={{ margin: 0 }}>
          Whether you have a question about a Bhagavad Gita verse, want to
          suggest a correction to a Sanskrit transliteration or Puranic telling,
          or wish to reach our editorial and privacy desk, please use the
          channels below.
        </p>

        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--line-card)",
            borderRadius: "16px",
            overflowX: "auto",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "left",
            }}
          >
            <thead>
              <tr style={{ borderBottom: "1px solid var(--line-soft)" }}>
                <th style={{ padding: "16px 20px", color: "var(--indigo)" }}>
                  For
                </th>
                <th style={{ padding: "16px 20px", color: "var(--indigo)" }}>
                  Write to
                </th>
              </tr>
            </thead>
            <tbody>
              {CONTACT_ROWS.map((row, idx) => (
                <tr
                  key={row.topic}
                  style={{
                    borderBottom:
                      idx === CONTACT_ROWS.length - 1
                        ? "none"
                        : "1px solid var(--line-row)",
                  }}
                >
                  <td style={{ padding: "16px 20px", fontWeight: 600 }}>
                    {row.topic}
                  </td>
                  <td style={{ padding: "16px 20px" }}>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      style={{ textDecoration: "underline" }}
                    >
                      {row.details}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ContactFormClient />

        <p style={{ margin: 0 }}>
          <strong>Operated by:</strong> {SITE_CONFIG.legalName},{" "}
          {SITE_CONFIG.postalAddress}.
        </p>

        <p style={{ margin: 0 }}>
          We aim to reply within {SITE_CONFIG.responseWorkingDays} working days.
          For a textual or translation correction, please include the page URL
          and your source reference if available so our reviewers can verify it
          accurately.
        </p>
      </LegalShell>
    </>
  );
}
