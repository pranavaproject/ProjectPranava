import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import { VEDAS_AND_UPANISHADS } from '@/data/devotional/ecosystem';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'The Four Vedas & Mukhya Upanishads',
  description:
    'Explore Rigveda, Yajurveda, Samaveda, Atharvaveda, and the Principal Upanishads on Digital Nalanda.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/vedas',
  },
};

export default function VedasPage() {
  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Digital Nalanda Home
          </DevotionalLink>{' '}
          / <span>Vedas &amp; Upanishads</span>
        </div>

        {/* Hero */}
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
            src="/images/devotional/vedas-puranas-art.jpg"
            alt="Vedas and Upanishads Artwork"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.38 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(24,11,6,0.92) 0%, rgba(24,11,6,0.68) 100%)',
            }}
          />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '750px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.1em', marginBottom: '8px' }}>
              श्रुतिः वेदान्तश्च · SHRUTI &amp; VEDANTA
            </div>
            <h1 className={styles.serifHeading} style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, margin: '0 0 12px' }}>
              The Four Vedas &amp; Principal Upanishads
            </h1>
            <p style={{ margin: '0 0 20px', fontSize: '15px', lineHeight: 1.7, color: '#EBD9C2' }}>
              The timeless source-spring of Sanatana Dharma—from hymns celebrating cosmic order and sacred sound to the luminous Upanishadic dialogues on consciousness and liberation.
            </p>
            <DevotionalLink href="/hierarchy" className={styles.btnPrimary}>
              View Veda &amp; Upanishad Hierarchy Plan <ArrowRight size={16} />
            </DevotionalLink>
          </div>
        </div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: '18px' }}>
          {VEDAS_AND_UPANISHADS.map((item) => (
            <div
              key={item.slug}
              style={{
                background: '#FFFFFF',
                border: '1px solid #E8DEC9',
                borderRadius: '18px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', background: '#FDF0E6', padding: '4px 10px', borderRadius: '999px' }}>
                  {item.type}
                </span>
                <span style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '14px', color: '#7C665A' }}>
                  {item.sanskritTitle}
                </span>
              </div>
              <h2 className={styles.serifHeading} style={{ fontSize: '21px', fontWeight: 700, color: '#24140E', margin: '0 0 6px' }}>
                {item.title}
              </h2>
              <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#7C665A', marginBottom: '10px' }}>{item.structure}</div>
              <p style={{ margin: '0 0 14px', fontSize: '13.5px', lineHeight: 1.65, color: '#4F3A30', flex: 1 }}>
                {item.essence}
              </p>
              <div style={{ background: '#FBF7F0', border: '1px solid #ECE1CE', borderRadius: '10px', padding: '10px 12px', fontSize: '12.5px', color: '#6E2A0B' }}>
                {item.famousMantra}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
