import type { Metadata } from "next";
import {
  Mulish,
  Philosopher,
  Tiro_Devanagari_Sanskrit,
} from "next/font/google";
import "./globals.css";
import { OmAudioProvider } from "@/components/OmAudioContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/lib/site-config";

const philosopher = Philosopher({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-philosopher",
  display: "swap",
});

const mulish = Mulish({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mulish",
  display: "swap",
});

const tiroSanskrit = Tiro_Devanagari_Sanskrit({
  subsets: ["devanagari", "latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} · ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description:
    "Explore the Bhagavad Gita and sacred spiritual stories of Bharat—Sanskrit verses, transliteration, four-quarter word meanings, practical reflections and clear insights.",
  openGraph: {
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${philosopher.variable} ${mulish.variable} ${tiroSanskrit.variable}`}
    >
      <body>
        <OmAudioProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </OmAudioProvider>
      </body>
    </html>
  );
}
