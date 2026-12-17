/**
 * Central site, analytics, advertising, and legal entity configuration.
 */
export const SITE_CONFIG = {
  name: "ProjectPranava",
  wordmarkLower: "projectpranava",
  tagline: "Listen. Inquire. Awaken.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.projectpranava.com",
  legalName: "ProjectPranava",
  postalAddress: "India",
  contactEmail: "contact@projectpranava.com",
  grievanceOfficer: "Editorial & Grievance Desk, ProjectPranava",
  jurisdictionCity: "Hyderabad",
  effectiveDate: "December 11, 2026",
  publishedDateIso: "2026-12-11T00:00:00Z",
  responseWorkingDays: 5,
  chatRetentionDays: "90 days",
  editorialCredit: "ProjectPranava Editorial Desk",
  adSenseClient: "ca-pub-4559222305405495",
  gtmId: "GTM-M7GTRPLT",
  gaId: "G-HG08VWJ3LN",
} as const;
