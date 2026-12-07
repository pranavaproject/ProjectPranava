import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import SlokaDeepDiveView from '@/components/devotional/SlokaDeepDiveView';
import JsonLdClient from '@/components/seo/JsonLdClient';
import { ECOSYSTEM_SAMPLE_SLOKAS } from '@/data/devotional/ecosystem';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Valmiki Ramayana Sample Sloka — Abhaya Pradana (Yuddha Kanda 18.33)',
  description:
    'Read Valmiki Ramayana Yuddha Kanda 18.33 with Devanagari, IAST, word meanings, deep commentary, life example, Gita cross-reference, FAQs, and seeker comments.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/ramayana-sample',
  },
};

export default function RamayanaSamplePage() {
  const sloka = ECOSYSTEM_SAMPLE_SLOKAS.ramayana;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: sloka.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div style={{ padding: '40px 0 72px' }}>
      <JsonLdClient data={faqSchema} />
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '20px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Digital Nalanda Home
          </DevotionalLink>{' '}
          /{' '}
          <DevotionalLink href="/ramayana" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Valmiki Ramayana
          </DevotionalLink>{' '}
          / <span>Yuddha Kanda 18.33</span>
        </div>

        <SlokaDeepDiveView sloka={sloka} bannerImage="/images/devotional/ramayana-art.jpg" />

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
          <DevotionalLink href="/ramayana" className={styles.btnSecondary}>
            <ArrowLeft size={16} /> Back to Ramayana Wing
          </DevotionalLink>
          <DevotionalLink href="/bhagavad-gita/chapter-18/sloka-66" className={styles.btnPrimary}>
            Compare with Gita 18.66 <ArrowRight size={16} />
          </DevotionalLink>
        </div>
      </div>
    </div>
  );
}
