import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import { DIGITAL_NALANDA_WINGS, MAHAPURANAS_CATALOG, VEDAS_AND_UPANISHADS } from '@/data/devotional/ecosystem';
import { ArrowRight, Library, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Digital Nalanda Library — All Scriptures, Puranas & Vedas',
  description:
    'Browse the complete Digital Nalanda catalog: Bhagavad Gita, Valmiki Ramayana, Mahabharata, Shiva Purana, Shrimad Bhagavatam, 18 Mahapuranas, Four Vedas, and Principal Upanishads.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/scriptures',
  },
};

export default function ScripturesCatalogPage() {
  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container}>
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Digital Nalanda Home
          </DevotionalLink>{' '}
          / <span>Scriptures Catalog</span>
        </div>

        {/* Hero */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '22px',
            background: '#24120B',
            color: '#FFF8EC',
            padding: '40px 34px',
            marginBottom: '40px',
            border: '1px solid rgba(230, 193, 122, 0.35)',
          }}
        >
          <img
            src="/images/devotional/digital-nalanda-hero.jpg"
            alt="Digital Nalanda Library"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32 }}
          />
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '760px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.09em', marginBottom: '10px' }}>
              <Library size={15} /> DIGITAL NALANDA ARCHIVE
            </div>
            <h1 className={styles.serifHeading} style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, margin: '0 0 12px' }}>
              Every Sacred Wing in One Living Library
            </h1>
            <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7, color: '#EBD9C2' }}>
              Explore the complete devotional ecosystem—starting with Shrimad Bhagavad Gita and expanding across Itihasa, Mahapuranas, Shruti Vedas, and Vedanta Upanishads.
            </p>
          </div>
        </div>

        {/* Primary Wings */}
        <section style={{ marginBottom: '48px' }}>
          <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 18px' }}>
            Primary Scripture Wings
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: '20px' }}>
            {DIGITAL_NALANDA_WINGS.map((wing) => (
              <DevotionalLink
                key={wing.slug}
                href={wing.href}
                className={styles.cardHover}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div style={{ position: 'relative', height: '160px', background: '#24120B' }}>
                  <img src={wing.image} alt={wing.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 20%, rgba(24,11,6,0.82) 100%)' }} />
                  <div style={{ position: 'absolute', bottom: '12px', left: '16px', right: '16px', color: '#FFF8EC' }}>
                    <div style={{ fontSize: '11px', fontWeight: 700, color: '#E6C17A' }}>{wing.status} · {wing.divisionsLabel}</div>
                    <div className={styles.serifHeading} style={{ fontSize: '20px', fontWeight: 700 }}>{wing.title}</div>
                  </div>
                </div>
                <div style={{ padding: '18px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <p style={{ margin: '0 0 12px', fontSize: '13.5px', lineHeight: 1.6, color: '#4F3A30', flex: 1 }}>{wing.description}</p>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#B84A14', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    Open Wing <ArrowRight size={14} />
                  </div>
                </div>
              </DevotionalLink>
            ))}
          </div>
        </section>

        {/* Puranas & Vedas Index */}
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '22px' }}>
          <div style={{ background: '#FFFFFF', border: '1px solid #E8DEC9', borderRadius: '18px', padding: '24px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', marginBottom: '4px' }}>MAHAPURANAS</div>
            <h3 className={styles.serifHeading} style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 14px', color: '#24140E' }}>
              Featured Puranas
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {MAHAPURANAS_CATALOG.map((p) => (
                <DevotionalLink
                  key={p.slug}
                  href={p.href}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: '#FBF7F0',
                    border: '1px solid #ECE1CE',
                    textDecoration: 'none',
                    color: '#24140E',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{p.title}</div>
                    <div style={{ fontSize: '12px', color: '#7C665A' }}>{p.tradition} · {p.divisionsCount}</div>
                  </div>
                  <ArrowRight size={14} color="#B84A14" />
                </DevotionalLink>
              ))}
            </div>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid #E8DEC9', borderRadius: '18px', padding: '24px' }}>
            <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', marginBottom: '4px' }}>SHRUTI &amp; VEDANTA</div>
            <h3 className={styles.serifHeading} style={{ fontSize: '22px', fontWeight: 700, margin: '0 0 14px', color: '#24140E' }}>
              Four Vedas &amp; Upanishads
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {VEDAS_AND_UPANISHADS.map((v) => (
                <DevotionalLink
                  key={v.slug}
                  href="/vedas"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: '#FBF7F0',
                    border: '1px solid #ECE1CE',
                    textDecoration: 'none',
                    color: '#24140E',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{v.title}</div>
                    <div style={{ fontSize: '12px', color: '#7C665A' }}>{v.type} · {v.structure}</div>
                  </div>
                  <ArrowRight size={14} color="#B84A14" />
                </DevotionalLink>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
