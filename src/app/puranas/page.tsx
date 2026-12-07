import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import { MAHAPURANAS_CATALOG } from '@/data/devotional/ecosystem';
import { ArrowRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Shiva Purana & The 18 Mahapuranas Archive',
  description:
    'Explore Shiva Mahapurana, Shrimad Bhagavata Purana, Vishnu Purana, Devi Bhagavatam, Garuda Purana, and Skanda Purana on Digital Nalanda.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/puranas',
  },
};

export default function PuranasPage() {
  const shivaSamhitas = [
    '1. Vidyeshvara Samhita (Shiva Linga worship & Panchakshara)',
    '2. Rudra Samhita (Srishti, Sati, Parvati, Kumara & Yuddha Khandas)',
    '3. Shatarudra Samhita (Sacred manifestations & avatars of Shiva)',
    '4. Kotirudra Samhita (The 12 Jyotirlingas & Shiva Sahasranama)',
    '5. Uma Samhita (Dharma, Karma, and Devi’s grace)',
    '6. Kailasa Samhita (Pranava & Advaita contemplation)',
    '7. Vayaviya Samhita (Shaiva Siddhanta & Yoga)',
  ];

  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Digital Nalanda Home
          </DevotionalLink>{' '}
          / <span>Shiva Purana &amp; Mahapuranas</span>
        </div>

        {/* Hero Banner */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '22px',
            background: '#1E0F09',
            color: '#FFF8EC',
            padding: '42px 34px',
            marginBottom: '36px',
            border: '1px solid rgba(230, 193, 122, 0.35)',
          }}
        >
          <img
            src="/images/devotional/shiva-purana-art.jpg"
            alt="Shiva Mahapurana Mount Kailash Artwork"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.42 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(24,11,6,0.92) 0%, rgba(24,11,6,0.65) 100%)',
            }}
          />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '750px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.1em', marginBottom: '8px' }}>
              अष्टादश महापुराणानि · SHIVA PURANA &amp; MAHA-PURANAS
            </div>
            <h1 className={styles.serifHeading} style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, margin: '0 0 12px' }}>
              The Mahapuranas Library
            </h1>
            <p style={{ margin: '0 0 22px', fontSize: '15px', lineHeight: 1.7, color: '#EBD9C2' }}>
              Where deep Vedic philosophy blossoms into living stories, sacred pilgrimages, and heartfelt devotion—highlighting the <strong>Shiva Mahapurana</strong>, <strong>Shrimad Bhagavatam</strong>, <strong>Vishnu Purana</strong>, and <strong>Devi Bhagavatam</strong>.
            </p>
            <DevotionalLink href="/shiva-purana-sample" className={styles.btnPrimary}>
              <Sparkles size={16} /> Read Featured Sloka: Shiva Purana Panchakshara <ArrowRight size={16} />
            </DevotionalLink>
          </div>
        </div>

        {/* Shiva Mahapurana Deep Spotlight */}
        <section
          id="shiva-purana-sample"
          style={{
            background: '#FFFFFF',
            border: '1px solid #E8DEC9',
            borderRadius: '20px',
            padding: '28px',
            marginBottom: '36px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '24px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', letterSpacing: '0.08em', marginBottom: '6px' }}>
              FEATURED PURANA ARCHITECTURE · 7 SAMHITAS
            </div>
            <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 10px' }}>
              Shiva Mahapurana (शिव महापुराणम्)
            </h2>
            <p style={{ margin: '0 0 16px', fontSize: '14px', lineHeight: 1.7, color: '#4F3A30' }}>
              Structured cleanly into its 7 canonical Samhitas so readers can explore sacred stories, Jyotirlinga history, and meditative slokas without getting lost across 24,000 verses.
            </p>
            <DevotionalLink href="/shiva-purana-sample" className={styles.btnPrimary}>
              Open Sample Shiva Purana Sloka <ArrowRight size={15} />
            </DevotionalLink>
          </div>

          <div style={{ background: '#FBF7F0', border: '1px solid #ECE1CE', borderRadius: '14px', padding: '18px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#8C3308', marginBottom: '10px' }}>
              THE SEVEN SAMHITAS OF SHIVA PURANA
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', fontSize: '13px', color: '#3E2B22' }}>
              {shivaSamhitas.map((s) => (
                <div key={s}>{s}</div>
              ))}
            </div>
          </div>
        </section>

        {/* All Puranas Grid */}
        <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 18px' }}>
          Explore Major Mahapuranas
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: '18px' }}>
          {MAHAPURANAS_CATALOG.map((p) => (
            <div
              key={p.slug}
              id={p.slug}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E8DEC9',
                borderRadius: '18px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ height: '150px', position: 'relative', background: '#24120B' }}>
                <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 20%, rgba(24,11,6,0.82) 100%)' }} />
                <div style={{ position: 'absolute', bottom: '12px', left: '16px', right: '16px', color: '#FFF8EC' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#E6C17A' }}>
                    {p.tradition.toUpperCase()} · {p.divisionsCount} · {p.slokasCount}
                  </div>
                  <div className={styles.serifHeading} style={{ fontSize: '20px', fontWeight: 700 }}>{p.title}</div>
                </div>
              </div>
              <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <p style={{ margin: '0 0 12px', fontSize: '13.5px', lineHeight: 1.6, color: '#4F3A30', flex: 1 }}>
                  {p.summary}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {p.keySections.map((sec, idx) => (
                    <span
                      key={idx}
                      style={{
                        fontSize: '11.5px',
                        background: '#FBF7F0',
                        border: '1px solid #ECE1CE',
                        color: '#5A4439',
                        padding: '4px 8px',
                        borderRadius: '7px',
                      }}
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
