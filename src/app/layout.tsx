import React from 'react';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalBaseProvider } from '@/components/devotional/DevotionalContext';
import DevotionalHeader from '@/components/devotional/DevotionalHeader';
import DevotionalFooter from '@/components/devotional/DevotionalFooter';

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: {
    default: 'Truhetu Devotional | Sacred Scriptures, Bhagavad Gita & Sloka Wisdom',
    template: '%s | Truhetu Devotional',
  },
  description:
    'Explore Hindu scriptures verse by verse—starting with Shrimad Bhagavad Gita and expanding to Mahabharata, Vedas, Upanishads, and Puranas with word-by-word meanings, examples, FAQs, and community comments.',
  openGraph: {
    siteName: 'Truhetu Devotional',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <DevotionalBaseProvider basePath="">
          <div className={styles.shell}>
            <DevotionalHeader />
            <main style={{ flex: 1 }}>{children}</main>
            <DevotionalFooter />
          </div>
        </DevotionalBaseProvider>
      </body>
    </html>
  );
}
