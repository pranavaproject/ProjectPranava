import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import { GITA_CHAPTERS, SLOKA_DEEP_DIVES } from '@/data/devotional/bhagavad-gita';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shrimad Bhagavad Gita — 18 Chapters & Sloka Guide',
  description:
    'Study all 18 Adhyayas of the Shrimad Bhagavad Gita across Karma Yoga, Bhakti Yoga, and Jnana Yoga with Sanskrit verses, explanations, examples, FAQs, and reflections.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/bhagavad-gita',
  },
};

export default function BhagavadGitaIndexPage() {
  const featuredSlokas = SLOKA_DEEP_DIVES.filter((s) => s.scriptureSlug === 'bhagavad-gita');
  const groups = [
    {
      title: 'Karma Yoga — Chapters 1 to 6',
      subtitle: 'Steadiness in Action, Duty & Mastering the Mind',
      chapters: GITA_CHAPTERS.filter((c) => c.number <= 6),
    },
    {
      title: 'Bhakti Yoga — Chapters 7 to 12',
      subtitle: 'Loving Devotion, Divine Splendor & Seeing the Sacred Everywhere',
      chapters: GITA_CHAPTERS.filter((c) => c.number >= 7 && c.number <= 12),
    },
    {
      title: 'Jnana Yoga — Chapters 13 to 18',
      subtitle: 'Wisdom of the Witness, Three Gunas & Fearless Surrender',
      chapters: GITA_CHAPTERS.filter((c) => c.number >= 13),
    },
  ];

  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Devotional Home
          </DevotionalLink>{' '}
          / <span>Shrimad Bhagavad Gita</span>
        </div>

        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            background: '#1E0F09',
            color: '#FFF8EC',
            borderRadius: '22px',
            padding: '40px 34px',
            marginBottom: '36px',
            border: '1px solid rgba(230, 193, 122, 0.35)',
          }}
        >
          <img
            src="/images/devotional/bhagavad-gita-art.jpg"
            alt="Shrimad Bhagavad Gita Artwork"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.36 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(24,11,6,0.92) 0%, rgba(24,11,6,0.68) 100%)',
            }}
          />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.1em', marginBottom: '8px' }}>
              श्रीमद्भगवद्गीता · 18 ADHYAYAS · 700 SLOKAS
            </div>
            <h1 className={styles.serifHeading} style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, margin: '0 0 12px' }}>
              Shrimad Bhagavad Gita
            </h1>
            <p style={{ margin: '0 0 22px', fontSize: '15px', lineHeight: 1.7, color: '#EBD9C2', maxWidth: '720px' }}>
              Spoken by Sri Krishna to Arjuna in the Bhishma Parva of the Mahabharata, the Bhagavad Gita bridges timeless philosophy with practical action, devotion, and inner peace.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {featuredSlokas.map((s) => (
                <DevotionalLink
                  key={s.id}
                  href={`/bhagavad-gita/${s.chapterSlug}/${s.slokaSlug}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(255,248,236,0.12)',
                    border: '1px solid rgba(230,193,122,0.4)',
                    color: '#FFE5B4',
                    padding: '8px 13px',
                    borderRadius: '9px',
                    fontSize: '13px',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  <Sparkles size={13} /> Gita {s.chapterNumber}.{s.slokaNumber}
                </DevotionalLink>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '38px' }}>
          {groups.map((grp) => (
            <section key={grp.title}>
              <div style={{ marginBottom: '16px' }}>
                <h2 className={styles.serifHeading} style={{ fontSize: '24px', fontWeight: 700, color: '#24140E', margin: '0 0 4px' }}>
                  {grp.title}
                </h2>
                <p style={{ margin: 0, fontSize: '14px', color: '#6E584D' }}>{grp.subtitle}</p>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))', gap: '16px' }}>
                {grp.chapters.map((ch) => (
                  <DevotionalLink
                    key={ch.number}
                    href={`/bhagavad-gita/${ch.slug}`}
                    className={styles.cardHover}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      background: '#FFFFFF',
                      border: '1px solid #E8DEC9',
                      borderRadius: '16px',
                      padding: '20px',
                      textDecoration: 'none',
                      color: 'inherit',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', background: '#FDF0E6', padding: '4px 10px', borderRadius: '999px' }}>
                        Chapter {ch.number} · {ch.verseCount} Slokas
                      </span>
                      <span style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '13px', color: '#7C665A' }}>
                        {ch.sanskritName}
                      </span>
                    </div>
                    <h3 className={styles.serifHeading} style={{ fontSize: '18.5px', fontWeight: 700, margin: '0 0 4px', color: '#24140E' }}>
                      {ch.transliteration}
                    </h3>
                    <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#7C665A', marginBottom: '8px' }}>
                      {ch.englishTitle}
                    </div>
                    <p style={{ margin: '0 0 12px', fontSize: '13.5px', lineHeight: 1.6, color: '#4F3A30', flex: 1 }}>
                      {ch.summary}
                    </p>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#B84A14', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <BookOpen size={14} /> Open Chapter {ch.number} <ArrowRight size={14} />
                    </div>
                  </DevotionalLink>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
