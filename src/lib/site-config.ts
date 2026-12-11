/**
 * Central site and legal entity configuration.
 * Update the legal fields before submitting for Google AdSense review.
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
  responseWorkingDays: 5,
  chatRetentionDays: "90 days",
  editorialCredit: "ProjectPranava Editorial Desk",
} as const;
