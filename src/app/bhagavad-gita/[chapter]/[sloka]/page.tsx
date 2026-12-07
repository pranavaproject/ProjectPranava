import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import SlokaDeepDiveView from '@/components/devotional/SlokaDeepDiveView';
import JsonLdClient from '@/components/seo/JsonLdClient';
import { SLOKA_DEEP_DIVES, getSlokaBySlugs } from '@/data/devotional/bhagavad-gita';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type Props = {
  params: Promise<{ chapter: string; sloka: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter, sloka } = await params;
  const data = getSlokaBySlugs('bhagavad-gita', chapter, sloka);
  if (!data) return { title: 'Sloka Not Found' };

  return {
    title: `Bhagavad Gita ${data.chapterNumber}.${data.slokaNumber} — ${data.title}`,
    description: `${data.translation} Detailed explanation, word-by-word meaning, real-life examples, scriptural references, FAQs, and reflections.`,
    alternates: {
      canonical: `https://devotional.truhetu.com/bhagavad-gita/${data.chapterSlug}/${data.slokaSlug}`,
    },
  };
}

export default async function BhagavadGitaSlokaPage({ params }: Props) {
  const { chapter, sloka } = await params;
  const data = getSlokaBySlugs('bhagavad-gita', chapter, sloka);
  if (!data) notFound();

  const gitaSlokas = SLOKA_DEEP_DIVES.filter((s) => s.scriptureSlug === 'bhagavad-gita');
  const currentIdx = gitaSlokas.findIndex((s) => s.id === data.id);
  const prevSloka = currentIdx > 0 ? gitaSlokas[currentIdx - 1] : null;
  const nextSloka = currentIdx >= 0 && currentIdx < gitaSlokas.length - 1 ? gitaSlokas[currentIdx + 1] : null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((faq) => ({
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
          <DevotionalLink href="/bhagavad-gita" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Bhagavad Gita
          </DevotionalLink>{' '}
          /{' '}
          <DevotionalLink
            href={`/bhagavad-gita/${data.chapterSlug}`}
            style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}
          >
            Chapter {data.chapterNumber}
          </DevotionalLink>{' '}
          / <span>Sloka {data.slokaNumber}</span>
        </div>

        <SlokaDeepDiveView sloka={data} />

        {/* Prev / Next Published Sloka */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginTop: '30px' }}>
          {prevSloka ? (
            <DevotionalLink
              href={`/bhagavad-gita/${prevSloka.chapterSlug}/${prevSloka.slokaSlug}`}
              className={styles.btnSecondary}
            >
              <ArrowLeft size={16} /> Gita {prevSloka.chapterNumber}.{prevSloka.slokaNumber}
            </DevotionalLink>
          ) : (
            <DevotionalLink href={`/bhagavad-gita/${data.chapterSlug}`} className={styles.btnSecondary}>
              <ArrowLeft size={16} /> Back to Chapter {data.chapterNumber}
            </DevotionalLink>
          )}
          {nextSloka && (
            <DevotionalLink
              href={`/bhagavad-gita/${nextSloka.chapterSlug}/${nextSloka.slokaSlug}`}
              className={styles.btnSecondary}
            >
              Gita {nextSloka.chapterNumber}.{nextSloka.slokaNumber} <ArrowRight size={16} />
            </DevotionalLink>
          )}
        </div>
      </div>
    </div>
  );
}
