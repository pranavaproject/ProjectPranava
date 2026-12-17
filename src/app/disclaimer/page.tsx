import type { Metadata } from "next";
import Link from "next/link";
import LegalShell from "@/components/LegalShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Disclaimer & Editorial Principles",
  description:
    "Educational and spiritual content disclaimer, editorial transparency, safety resources and advertising disclosure for ProjectPranava.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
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
              name: "Disclaimer",
              item: `${SITE_CONFIG.url}/disclaimer`,
            },
          ],
        }}
      />

      <LegalShell
        title="Disclaimer"
        effectiveDate={SITE_CONFIG.effectiveDate}
      >
        <p style={{ margin: 0 }}>
          <strong style={{ color: "var(--indigo)" }}>
            Spiritual and educational content.
          </strong>{" "}
          Our pages share scriptural verses, Puranic stories and reflections for
          learning and contemplation. Translations and interpretations vary
          across Hindu traditions and lineages, and our readings are offered in
          respect rather than as the sole valid interpretation.
        </p>

        <p style={{ margin: 0 }}>
          <strong style={{ color: "var(--indigo)" }}>
            Not professional advice.
          </strong>{" "}
          Nothing published on this website constitutes medical, psychological,
          legal or financial advice. Please consult a qualified professional for
          health, legal or financial matters. If you or someone near you is in
          immediate distress or danger, please contact local emergency services
          (112 in India) or Tele-MANAS (14416) right away.
        </p>

        <p style={{ margin: 0 }}>
          <strong style={{ color: "var(--indigo)" }}>
            Traditional practices.
          </strong>{" "}
          Follow fasting, vratas and spiritual observances only in accordance
          with your personal health and medical guidance. Specialized sadhanas
          and mantra traditions are best learned directly from a qualified
          teacher.
        </p>

        <p style={{ margin: 0 }}>
          <strong style={{ color: "var(--indigo)" }}>
            Editorial review &amp; corrections.
          </strong>{" "}
          Content is prepared using careful research, AI-assisted editorial
          workflows, and human review before publication. Should you notice any
          error in Sanskrit text, transliteration or context, please report it to{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            style={{ textDecoration: "underline" }}
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>

        <p style={{ margin: 0 }}>
          <strong style={{ color: "var(--indigo)" }}>Advertising.</strong> Ads
          displayed on the site are served by third-party advertising partners
          such as Google (via Google AdSense). Display of an advertisement does
          not imply endorsement by {SITE_CONFIG.legalName}. To learn how cookies
          and ad preferences work, read our{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>
            Privacy &amp; Cookie Policy
          </Link>{" "}
          or{" "}
          <Link href="/contact" style={{ textDecoration: "underline" }}>
            contact us
          </Link>
          .
        </p>
      </LegalShell>
    </>
  );
}
