import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import { RAMAYANA_KANDAS } from '@/data/devotional/ecosystem';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Valmiki Ramayana — Seven Kandas & Sloka Wisdom',
  description:
    'Explore all 7 Kandas of the Valmiki Ramayana (Bala, Ayodhya, Aranya, Kishkindha, Sundara, Yuddha, Uttara) with sloka explanations, examples, FAQs, and reflections.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/ramayana',
  },
};

export default function RamayanaPage() {
  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Digital Nalanda Home
          </DevotionalLink>{' '}
          / <span>Valmiki Ramayana</span>
        </div>

        {/* Hero Banner with Artwork */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '22px',
            background: '#24120B',
            color: '#FFF8EC',
            padding: '42px 34px',
            marginBottom: '36px',
            border: '1px solid rgba(230, 193, 122, 0.35)',
          }}
        >
          <img
            src="/images/devotional/ramayana-art.jpg"
            alt="Valmiki Ramayana Artwork"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.38 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(24,11,6,0.92) 0%, rgba(24,11,6,0.68) 100%)',
            }}
          />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '740px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.1em', marginBottom: '8px' }}>
              वाल्मीकि रामायणम् · ADI KAVYA · 7 KANDAS · 24,000 SLOKAS
            </div>
            <h1 className={styles.serifHeading} style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, margin: '0 0 12px' }}>
              Valmiki Ramayana
            </h1>
            <p style={{ margin: '0 0 22px', fontSize: '15px', lineHeight: 1.7, color: '#EBD9C2' }}>
              Known as the Adi Kavya—the first poetic epic—Maharishi Valmiki’s Ramayana teaches Dharma through lived character: Sri Rama’s quiet steadiness, Mata Sita’s courage, Lakshmana’s service, and Hanuman’s selfless devotion.
            </p>
            <DevotionalLink href="/ramayana-sample" className={styles.btnPrimary}>
              <Sparkles size={16} /> Read Featured Sloka: Yuddha Kanda 18.33 <ArrowRight size={16} />
            </DevotionalLink>
          </div>
        </div>

        {/* All 7 Kandas Grid */}
        <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 18px' }}>
          The Seven Canonical Kandas
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '18px' }}>
          {RAMAYANA_KANDAS.map((kanda) => (
            <div
              key={kanda.slug}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E8DEC9',
                borderRadius: '18px',
                padding: '22px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', background: '#FDF0E6', padding: '4px 10px', borderRadius: '999px' }}>
                  Kanda {kanda.number} · {kanda.sargasCount} Sargas
                </span>
                <span style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '14px', color: '#7C665A' }}>
                  {kanda.sanskritName}
                </span>
              </div>

              <h3 className={styles.serifHeading} style={{ fontSize: '20px', fontWeight: 700, color: '#24140E', margin: '0 0 8px' }}>
                {kanda.title}
              </h3>
              <p style={{ margin: '0 0 14px', fontSize: '13.5px', lineHeight: 1.65, color: '#4F3A30', flex: 1 }}>
                {kanda.summary}
              </p>

              <div style={{ background: '#FBF7F0', border: '1px solid #ECE1CE', borderRadius: '10px', padding: '10px 12px', fontSize: '12.5px', color: '#6E2A0B', marginBottom: '12px' }}>
                <strong>Heart Episode:</strong> {kanda.keyEpisode}
              </div>

              {kanda.number === 6 ? (
                <DevotionalLink
                  href="/ramayana-sample"
                  style={{ fontSize: '13px', fontWeight: 600, color: '#B84A14', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  <BookOpen size={14} /> Read Sample Sloka (Abhaya Pradana) <ArrowRight size={14} />
                </DevotionalLink>
              ) : (
                <span style={{ fontSize: '12.5px', color: '#7C665A', fontWeight: 500 }}>
                  Sloka-by-sloka commentary queued in Phase 2
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
