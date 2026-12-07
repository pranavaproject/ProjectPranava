import type { Metadata } from 'next';
import DevotionalHomepage from '@/components/devotional/DevotionalHomepage';
import JsonLdClient from '@/components/seo/JsonLdClient';
import { DEVOTIONAL_PLATFORM_FAQS } from '@/data/devotional/bhagavad-gita';

export const metadata: Metadata = {
  title: 'Truhetu Devotional | Bhagavad Gita, Mahabharata, Vedas & Puranas',
  description:
    'Explore Sanatana Dharma scriptures verse by verse—starting with Shrimad Bhagavad Gita and expanding into Mahabharata, Vedas, Upanishads, and Puranas with examples, FAQs, and seeker comments.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/',
  },
};

export default function DevotionalHomePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DEVOTIONAL_PLATFORM_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLdClient data={faqSchema} />
      <DevotionalHomepage />
    </>
  );
}
