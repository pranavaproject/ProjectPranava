import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import ConsentManager from "@/components/ConsentManager";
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
  other: {
    "google-adsense-account": SITE_CONFIG.adSenseClient,
  },
  openGraph: {
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/editorial/gita-kurukshetra.jpg",
        width: 1200,
        height: 630,
        alt: "ProjectPranava — Bhagavad Gita studies and sacred stories of Bharat",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/editorial/gita-kurukshetra.jpg"],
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
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${SITE_CONFIG.adSenseClient}`}
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <Script id="google-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              'ad_storage': 'denied',
              'ad_user_data': 'denied',
              'ad_personalization': 'denied',
              'analytics_storage': 'denied',
              'functionality_storage': 'granted',
              'security_storage': 'granted',
              'wait_for_update': 500
            });
            try {
              var saved = localStorage.getItem('pranava_cookie_consent_v1');
              if (saved) {
                var parsed = JSON.parse(saved);
                gtag('consent', 'update', {
                  'ad_storage': parsed.advertising ? 'granted' : 'denied',
                  'ad_user_data': parsed.advertising ? 'granted' : 'denied',
                  'ad_personalization': parsed.advertising ? 'granted' : 'denied',
                  'analytics_storage': parsed.analytics ? 'granted' : 'denied'
                });
              }
            } catch (e) {}
          `}
        </Script>
        <OmAudioProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <ConsentManager />
        </OmAudioProvider>
        <Script
          src={`https://www.googletagmanager.com/gtm.js?id=${SITE_CONFIG.gtmId}`}
          strategy="afterInteractive"
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${SITE_CONFIG.gaId}');
          `}
        </Script>
      </body>
    </html>
  );
}
