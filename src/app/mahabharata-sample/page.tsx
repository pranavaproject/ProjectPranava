import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import SlokaDeepDiveView from '@/components/devotional/SlokaDeepDiveView';
import JsonLdClient from '@/components/seo/JsonLdClient';
import { SLOKA_DEEP_DIVES } from '@/data/devotional/bhagavad-gita';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Mahabharata Sample Sloka — Yaksha Prashna (Vana Parva)',
  description:
    'See how Mahabharata slokas are explained in detail on devotional.truhetu.com with Sanskrit, word meanings, examples, references, FAQs, and community comments.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/mahabharata-sample',
  },
};

export default function MahabharataSamplePage() {
  const sloka = SLOKA_DEEP_DIVES.find((s) => s.scriptureSlug === 'mahabharata') || SLOKA_DEEP_DIVES[0];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: sloka.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div style={{ padding: '40px 0 72px' }}>
      <JsonLdClient data={faqSchema} />
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '20px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Devotional Home
          </DevotionalLink>{' '}
          /{' '}
          <DevotionalLink href="/hierarchy" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Mahabharata (Phase 2)
          </DevotionalLink>{' '}
          / <span>Yaksha Prashna Sample</span>
        </div>

        <SlokaDeepDiveView sloka={sloka} />

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
          <DevotionalLink href="/" className={styles.btnSecondary}>
            <ArrowLeft size={16} /> Back to Devotional Home
          </DevotionalLink>
          <DevotionalLink href="/bhagavad-gita" className={styles.btnPrimary}>
            Start Phase 1: Bhagavad Gita <ArrowRight size={16} />
          </DevotionalLink>
        </div>
      </div>
    </div>
  );
}
