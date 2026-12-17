import type { Metadata } from "next";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalShell from "@/components/LegalShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy & Cookie Policy",
  description:
    "How ProjectPranava handles data, browser storage, cookies, analytics, Google advertising partners and your privacy rights.",
  alternates: {
    canonical: "/privacy",
  },
};

const DATA_COLLECTED = [
  {
    info: "Messages you email us",
    why: "To read and reply to your question, correction or request",
  },
  {
    info: "Browser preferences and private notes (localStorage)",
    why: "Saved locally on your own device for Om audio state, transliteration toggle, bookmarks and private reflection notes; never transmitted to our servers",
  },
  {
    info: "Standard server logs (IP address, browser type, pages visited)",
    why: "Site security, reliability and aggregate usage measurement",
  },
];

const COOKIES = [
  {
    type: "Essential",
    purpose: "Security, routing and core site delivery",
    refuse: "No, the site needs it",
  },
  {
    type: "Preferences",
    purpose: "Remembers Om sound state, transliteration display, bookmarks and private browser notes",
    refuse: "Yes (via browser settings)",
  },
  {
    type: "Analytics",
    purpose: "Shows which pages are read and helps improve content clarity",
    refuse: "Yes",
  },
  {
    type: "Advertising",
    purpose: "Lets Google and advertising partners show and measure ads",
    refuse: "Yes",
  },
];

export default function PrivacyPage() {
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
              name: "Privacy Policy",
              item: `${SITE_CONFIG.url}/privacy`,
            },
          ],
        }}
      />

      <LegalShell
        title="Privacy Policy"
        effectiveDate={SITE_CONFIG.effectiveDate}
      >
        <p style={{ margin: 0 }}>
          This policy explains what {SITE_CONFIG.legalName} (“we”) collects
          through <strong>projectpranava.com</strong>, why, and what you can ask
          of us. You can read every scripture study and story on this site
          without creating an account.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          What we collect and why
        </h2>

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
                <th style={{ padding: "14px 18px", color: "var(--indigo)" }}>
                  Information
                </th>
                <th style={{ padding: "14px 18px", color: "var(--indigo)" }}>
                  Why we use it
                </th>
              </tr>
            </thead>
            <tbody>
              {DATA_COLLECTED.map((row, idx) => (
                <tr
                  key={row.info}
                  style={{
                    borderBottom:
                      idx === DATA_COLLECTED.length - 1
                        ? "none"
                        : "1px solid var(--line-row)",
                  }}
                >
                  <td style={{ padding: "14px 18px", fontWeight: 600 }}>
                    {row.info}
                  </td>
                  <td style={{ padding: "14px 18px" }}>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Consent
        </h2>
        <p style={{ margin: 0 }}>
          We process personal data with your consent or where the law permits.
          You can withdraw consent at any time by writing to{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            style={{ textDecoration: "underline" }}
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Who we share it with
        </h2>
        <ul
          style={{
            margin: 0,
            paddingLeft: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <li>
            <strong>Hosting and infrastructure providers</strong> (such as Vercel
            and Supabase) that deliver pages securely.
          </li>
          <li>
            <strong>Analytics and advertising partners</strong>, including
            Google (Google Analytics and Google AdSense) and Google Tag Manager.
          </li>
          <li>
            <strong>Authorities</strong>, when the law requires it.
          </li>
        </ul>
        <p style={{ margin: 0 }}>
          We do not sell your personal data for money. Some service providers
          may process technical log data outside India.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Advertising
        </h2>
        <ul
          style={{
            margin: 0,
            paddingLeft: "22px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <li>
            Third-party vendors, including Google (via Google AdSense), use
            cookies to serve ads based on your prior visits to this site or
            other sites.
          </li>
          <li>
            Google’s use of advertising cookies enables it and its partners to
            serve ads to you based on your visit to this site and/or other sites
            on the Internet.
          </li>
          <li>
            You may opt out of personalised advertising by visiting{" "}
            <a
              href="https://myadcenter.google.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
              Google My Ad Center
            </a>{" "}
            or{" "}
            <a
              href="https://adssettings.google.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
              Google Ads Settings
            </a>
            , or opt out of some third-party vendors’ uses of cookies for
            personalised advertising at{" "}
            <a
              href="https://www.aboutads.info"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
              aboutads.info
            </a>
            .
          </li>
          <li>
            We also use Google Analytics ({SITE_CONFIG.gaId}) and Google Tag
            Manager ({SITE_CONFIG.gtmId}) to understand aggregate readership and
            improve clarity. You can control analytics consent below or install
            the{" "}
            <a
              href="https://tools.google.com/dlpage/gaoptout"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline" }}
            >
              Google Analytics Opt-out Browser Add-on
            </a>
            .
          </li>
        </ul>
        <p style={{ margin: 0 }}>
          See{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "underline" }}
          >
            how Google uses information from sites or apps that use its services
          </a>
          .
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Keeping and protecting data
        </h2>
        <p style={{ margin: 0 }}>
          We keep correspondence only as long as needed to respond or comply
          with legal duties. We use reasonable safeguards, but no system is
          perfectly secure. If a breach affects your data, we will notify you as
          the law requires.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Your choices and rights
        </h2>
        <p style={{ margin: 0 }}>
          You may ask to see, correct, update or erase personal data you have
          shared with us, withdraw consent, or nominate someone to act for you.
          Write to {SITE_CONFIG.grievanceOfficer} at{" "}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            style={{ textDecoration: "underline" }}
          >
            {SITE_CONFIG.contactEmail}
          </a>
          . We will respond within {SITE_CONFIG.responseWorkingDays} working
          days, and no later than the law allows. After using our grievance
          process, you may approach the Data Protection Board of India where the
          law provides.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Children
        </h2>
        <p style={{ margin: 0 }}>
          We do not knowingly collect personal data from children under 18. A
          parent who believes a child has sent personal details by email can ask
          us to delete them.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Changes
        </h2>
        <p style={{ margin: 0 }}>
          We will post updates here with a new effective date.
        </p>

        <h2
          className="font-heading"
          style={{ margin: "12px 0 0", fontSize: "28px", color: "var(--indigo)" }}
        >
          Cookie Policy
        </h2>
        <p style={{ margin: 0 }}>
          Cookies are small files saved by your browser. We and our partners use
          them, and similar browser storage, as follows:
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
                <th style={{ padding: "14px 18px", color: "var(--indigo)" }}>
                  Type
                </th>
                <th style={{ padding: "14px 18px", color: "var(--indigo)" }}>
                  What it does
                </th>
                <th style={{ padding: "14px 18px", color: "var(--indigo)" }}>
                  Can you refuse it?
                </th>
              </tr>
            </thead>
            <tbody>
              {COOKIES.map((c, idx) => (
                <tr
                  key={c.type}
                  style={{
                    borderBottom:
                      idx === COOKIES.length - 1
                        ? "none"
                        : "1px solid var(--line-row)",
                  }}
                >
                  <td style={{ padding: "14px 18px", fontWeight: 600 }}>
                    {c.type}
                  </td>
                  <td style={{ padding: "14px 18px" }}>{c.purpose}</td>
                  <td style={{ padding: "14px 18px" }}>{c.refuse}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={{ margin: 0 }}>
          You can delete or block cookies in your browser settings, or update
          your analytics and advertising consent choice at any time using the
          button below. Where the law requires consent, optional analytics and
          advertising cookies remain disabled until you choose your preference.
        </p>

        <div>
          <CookieSettingsButton
            label="Manage Cookie Preferences"
            variant="pill"
          />
        </div>
      </LegalShell>
    </>
  );
}
