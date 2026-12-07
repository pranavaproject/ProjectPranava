import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import SlokaDeepDiveView from '@/components/devotional/SlokaDeepDiveView';
import JsonLdClient from '@/components/seo/JsonLdClient';
import { ECOSYSTEM_SAMPLE_SLOKAS } from '@/data/devotional/ecosystem';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shiva Purana Sample Sloka — Namah Shivaya Panchakshara Essence',
  description:
    'Read a Shiva Mahapurana sloka with Devanagari, IAST, word-by-word meanings, Bhavartha explanation, daily life example, Vedic reference, FAQs, and seeker comments.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/shiva-purana-sample',
  },
};

export default function ShivaPuranaSamplePage() {
  const sloka = ECOSYSTEM_SAMPLE_SLOKAS['shiva-purana'];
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
          <DevotionalLink href="/puranas" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Shiva &amp; Mahapuranas
          </DevotionalLink>{' '}
          / <span>Panchakshara Sloka</span>
        </div>

        <SlokaDeepDiveView sloka={sloka} bannerImage="/images/devotional/shiva-purana-art.jpg" />

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
          <DevotionalLink href="/puranas" className={styles.btnSecondary}>
            <ArrowLeft size={16} /> Back to Puranas Wing
          </DevotionalLink>
          <DevotionalLink href="/bhagavad-gita/chapter-2/sloka-47" className={styles.btnPrimary}>
            Read Bhagavad Gita 2.47 <ArrowRight size={16} />
          </DevotionalLink>
        </div>
      </div>
    </div>
  );
}
