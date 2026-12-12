import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { OmAudioProvider } from "@/components/OmAudioContext";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { SITE_CONFIG } from "@/lib/site-config";

const philosopher = localFont({
  src: [
    {
      path: "./fonts/philosopher-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/philosopher-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-philosopher",
  display: "swap",
});

const mulish = localFont({
  src: "./fonts/mulish-latin-400-700-normal.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-mulish",
  display: "swap",
});

const tiroDevanagari = localFont({
  src: [
    {
      path: "./fonts/tiro-sanskrit-devanagari-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/tiro-sanskrit-devanagari-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-devanagari",
  display: "swap",
});

const tiroLatin = localFont({
  src: [
    {
      path: "./fonts/tiro-sanskrit-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/tiro-sanskrit-latin-400-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-devanagari-latin",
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
      className={`${philosopher.variable} ${mulish.variable} ${tiroDevanagari.variable} ${tiroLatin.variable}`}
    >
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4559222305405495"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <OmAudioProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </OmAudioProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-M7GTRPLT"
          strategy="afterInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HG08VWJ3LN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-HG08VWJ3LN');
          `}
        </Script>
      </body>
    </html>
  );
}
