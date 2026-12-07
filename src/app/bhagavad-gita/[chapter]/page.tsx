import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import {
  GITA_CHAPTERS,
  getGitaChapterBySlug,
  getSlokasForChapter,
} from '@/data/devotional/bhagavad-gita';
import { ArrowLeft, ArrowRight, ScrollText, Sparkles } from 'lucide-react';

type Props = {
  params: Promise<{ chapter: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { chapter } = await params;
  const ch = getGitaChapterBySlug(chapter);
  if (!ch) return { title: 'Chapter Not Found' };
  return {
    title: `Bhagavad Gita Chapter ${ch.number}: ${ch.transliteration}`,
    description: `${ch.englishTitle} — ${ch.summary}`,
    alternates: {
      canonical: `https://devotional.truhetu.com/bhagavad-gita/${ch.slug}`,
    },
  };
}

export default async function BhagavadGitaChapterPage({ params }: Props) {
  const { chapter } = await params;
  const ch = getGitaChapterBySlug(chapter);
  if (!ch) notFound();

  const deepSlokas = getSlokasForChapter(ch.slug);
  const prevChapter = GITA_CHAPTERS.find((c) => c.number === ch.number - 1);
  const nextChapter = GITA_CHAPTERS.find((c) => c.number === ch.number + 1);

  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container} style={{ maxWidth: '980px' }}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Devotional Home
          </DevotionalLink>{' '}
          /{' '}
          <DevotionalLink href="/bhagavad-gita" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Bhagavad Gita
          </DevotionalLink>{' '}
          / <span>Chapter {ch.number}</span>
        </div>

        {/* Chapter Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #24120B 0%, #3A1D12 100%)',
            color: '#FFF8EC',
            borderRadius: '20px',
            padding: '32px',
            marginBottom: '28px',
            border: '1px solid rgba(230, 193, 122, 0.35)',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.08em' }}>
              ADHYAYA {ch.number} · {ch.yogaPath.toUpperCase()} · {ch.verseCount} SLOKAS
            </span>
          </div>
          <div style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '19px', color: '#FFE5B4', marginBottom: '4px' }}>
            {ch.sanskritName}
          </div>
          <h1 className={styles.serifHeading} style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, margin: '0 0 6px' }}>
            {ch.transliteration}
          </h1>
          <div style={{ fontSize: '15px', color: '#E6C17A', fontWeight: 600, marginBottom: '14px' }}>
            {ch.englishTitle}
          </div>
          <p style={{ margin: '0 0 16px', fontSize: '15px', lineHeight: 1.7, color: '#EBD9C2' }}>
            {ch.summary}
          </p>
          <div
            style={{
              background: 'rgba(255,248,236,0.08)',
              borderLeft: '3px solid #E6C17A',
              padding: '12px 16px',
              borderRadius: '0 10px 10px 0',
              fontSize: '14px',
              color: '#FFFDF8',
            }}
          >
            <strong>Core Insight:</strong> {ch.keyTakeaway}
          </div>
        </div>

        {/* Deep-Dive Slokas Published */}
        <section style={{ marginBottom: '34px' }}>
          <h2 className={styles.serifHeading} style={{ fontSize: '23px', fontWeight: 700, color: '#24140E', margin: '0 0 14px' }}>
            Detailed Sloka Studies in Chapter {ch.number}
          </h2>

          {deepSlokas.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {deepSlokas.map((s) => (
                <DevotionalLink
                  key={s.id}
                  href={`/bhagavad-gita/${s.chapterSlug}/${s.slokaSlug}`}
                  className={styles.cardHover}
                  style={{
                    display: 'block',
                    background: '#FFFFFF',
                    border: '1px solid #E8DEC9',
                    borderRadius: '16px',
                    padding: '22px',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#B84A14', background: '#FDF0E6', padding: '4px 10px', borderRadius: '999px' }}>
                      Sloka {s.chapterNumber}.{s.slokaNumber} · Complete 7-Block Study
                    </span>
                    <span style={{ fontSize: '12.5px', fontWeight: 600, color: '#B84A14', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      Read &amp; Comment <ArrowRight size={14} />
                    </span>
                  </div>
                  <h3 className={styles.serifHeading} style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 8px', color: '#24140E' }}>
                    {s.title}
                  </h3>
                  <div style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '15px', color: '#6E2A0B', marginBottom: '8px' }}>
                    {s.devanagari.join(' ')}
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', color: '#4F3A30', lineHeight: 1.6 }}>{s.translation}</p>
                </DevotionalLink>
              ))}
            </div>
          ) : (
            <div
              style={{
                background: '#FFFFFF',
                border: '1px solid #E8DEC9',
                borderRadius: '16px',
                padding: '24px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#24140E', marginBottom: '8px' }}>
                <Sparkles size={17} color="#B84A14" /> Sloka-by-Sloka Commentaries Coming Soon for Chapter {ch.number}
              </div>
              <p style={{ margin: '0 0 16px', fontSize: '14px', color: '#5A4439', lineHeight: 1.65 }}>
                All {ch.verseCount} verses of <strong>{ch.transliteration}</strong> will follow our standardized 7-block study format (Sanskrit, Word-by-Word, Detailed Explanation, Examples, References, FAQs &amp; Comments). Meanwhile, explore our flagship published deep-dive:
              </p>
              <DevotionalLink href="/bhagavad-gita/chapter-2/sloka-47" className={styles.btnPrimary}>
                <ScrollText size={16} /> Read Gita 2.47 Deep Dive <ArrowRight size={15} />
              </DevotionalLink>
            </div>
          )}
        </section>

        {/* Chapter Verse Map Preview */}
        <section
          style={{
            background: '#FFFFFF',
            border: '1px solid #E8DEC9',
            borderRadius: '16px',
            padding: '22px',
            marginBottom: '28px',
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 700, color: '#24140E', marginBottom: '12px' }}>
            Verse Index ({ch.verseCount} Slokas in Chapter {ch.number})
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
            {Array.from({ length: ch.verseCount }, (_, i) => i + 1).map((num) => {
              const published = deepSlokas.find((s) => s.slokaNumber === String(num));
              if (published) {
                return (
                  <DevotionalLink
                    key={num}
                    href={`/bhagavad-gita/${ch.slug}/${published.slokaSlug}`}
                    style={{
                      padding: '6px 11px',
                      borderRadius: '8px',
                      background: '#B84A14',
                      color: '#FFFFFF',
                      fontSize: '12.5px',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    {ch.number}.{num} ★
                  </DevotionalLink>
                );
              }
              return (
                <span
                  key={num}
                  title={`Sloka ${ch.number}.${num} queued`}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '8px',
                    background: '#FBF7F0',
                    border: '1px solid #ECE1CE',
                    color: '#7C665A',
                    fontSize: '12px',
                  }}
                >
                  {ch.number}.{num}
                </span>
              );
            })}
          </div>
        </section>

        {/* Chapter Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          {prevChapter ? (
            <DevotionalLink href={`/bhagavad-gita/${prevChapter.slug}`} className={styles.btnSecondary}>
              <ArrowLeft size={16} /> Ch. {prevChapter.number}: {prevChapter.transliteration}
            </DevotionalLink>
          ) : (
            <div />
          )}
          {nextChapter && (
            <DevotionalLink href={`/bhagavad-gita/${nextChapter.slug}`} className={styles.btnSecondary}>
              Ch. {nextChapter.number}: {nextChapter.transliteration} <ArrowRight size={16} />
            </DevotionalLink>
          )}
        </div>
      </div>
    </div>
  );
}
