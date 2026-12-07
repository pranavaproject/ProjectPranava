import type { Metadata } from 'next';
import styles from '@/components/devotional/devotional.module.css';
import { DevotionalLink } from '@/components/devotional/DevotionalContext';
import {
  DEVOTIONAL_HIERARCHY_LEVELS,
  SCRIPTURE_COLLECTIONS,
  SLOKA_ANATOMY_BLOCKS,
} from '@/lib/devotional/hierarchy';
import { ArrowRight, GitBranch, Layers, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Scripture Hierarchy Plan & Multi-Phase Roadmap',
  description:
    'Complete 5-level taxonomy and URL architecture for devotional.truhetu.com covering Bhagavad Gita, Mahabharata, Ramayana, Four Vedas, Upanishads, and Mahapuranas.',
  alternates: {
    canonical: 'https://devotional.truhetu.com/hierarchy',
  },
};

export default function DevotionalHierarchyPage() {
  return (
    <div style={{ padding: '44px 0 72px' }}>
      <div className={styles.container}>
        {/* Breadcrumb */}
        <div style={{ fontSize: '13px', color: '#7C665A', marginBottom: '18px' }}>
          <DevotionalLink href="/" style={{ color: '#B84A14', textDecoration: 'none', fontWeight: 600 }}>
            Devotional Home
          </DevotionalLink>{' '}
          / <span>Hierarchy Plan</span>
        </div>

        {/* Hero Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #24120B 0%, #3A1D12 100%)',
            color: '#FFF8EC',
            borderRadius: '22px',
            padding: '36px 32px',
            marginBottom: '36px',
            border: '1px solid rgba(230, 193, 122, 0.35)',
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 700, color: '#E6C17A', letterSpacing: '0.09em', marginBottom: '10px' }}>
            <GitBranch size={15} /> ARCHITECTURAL BLUEPRINT · DEVOTIONAL.TRUHETU.COM
          </div>
          <h1
            className={styles.serifHeading}
            style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, margin: '0 0 12px', lineHeight: 1.15 }}
          >
            Scriptural Knowledge Hierarchy Plan
          </h1>
          <p style={{ margin: 0, fontSize: '15px', lineHeight: 1.7, color: '#DECBB5', maxWidth: '760px' }}>
            A clean, scalable 5-level information architecture built to start deeply with{' '}
            <strong>Shrimad Bhagavad Gita</strong> and grow effortlessly into{' '}
            <strong>Mahabharata, Ramayana, Vedas, Upanishads, and Puranas</strong>—while keeping every sloka URL readable, SEO-friendly, and consistent.
          </p>
        </div>

        {/* Section 1: 5-Level Tree */}
        <section style={{ marginBottom: '48px' }}>
          <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 16px' }}>
            1. Five-Level Canonical Tree
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {DEVOTIONAL_HIERARCHY_LEVELS.map((lvl) => (
              <div
                key={lvl.id}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '16px',
                  padding: '22px 24px',
                  display: 'grid',
                  gridTemplateColumns: 'minmax(220px, 1.1fr) minmax(260px, 1.6fr) minmax(220px, 1fr)',
                  gap: '18px',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#B84A14', marginBottom: '4px' }}>
                    LEVEL {lvl.level} · {lvl.sanskritTerm.toUpperCase()}
                  </div>
                  <div className={styles.serifHeading} style={{ fontSize: '20px', fontWeight: 700, color: '#24140E' }}>
                    {lvl.label}
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.65, color: '#4F3A30' }}>
                  {lvl.description}
                </p>

                <div
                  style={{
                    background: '#FBF7F0',
                    border: '1px solid #ECE1CE',
                    borderRadius: '10px',
                    padding: '10px 12px',
                    fontSize: '12px',
                    color: '#6E2A0B',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '4px' }}>URL / Mapping Example</div>
                  <div style={{ fontFamily: 'monospace', wordBreak: 'break-word' }}>{lvl.urlSegmentExample}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Collections & Phased Rollout */}
        <section style={{ marginBottom: '48px' }}>
          <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 16px' }}>
            2. Multi-Phase Scripture Expansion Plan
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {SCRIPTURE_COLLECTIONS.map((col) => (
              <div
                key={col.slug}
                id={col.slug}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '18px',
                  padding: '26px',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                  <h3 className={styles.serifHeading} style={{ fontSize: '22px', fontWeight: 700, color: '#24140E', margin: 0 }}>
                    {col.title}
                  </h3>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#B84A14' }}>{col.tagline}</span>
                </div>
                <p style={{ margin: '0 0 18px', fontSize: '14px', color: '#5A4439', lineHeight: 1.6 }}>{col.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '14px' }}>
                  {col.scriptures.map((sc) => (
                    <div
                      key={sc.slug}
                      style={{
                        background: '#FBF7F0',
                        border: '1px solid #EAE0D0',
                        borderRadius: '14px',
                        padding: '18px',
                      }}
                    >
                      <div style={{ fontSize: '11px', fontWeight: 700, color: '#A97424', marginBottom: '4px' }}>
                        {sc.phase} · {sc.totalDivisions} · {sc.totalVerses}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '17px', color: '#24140E', marginBottom: '6px' }}>
                        {sc.title}
                      </div>
                      <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: 1.6, color: '#4F3A30' }}>
                        {sc.summary}
                      </p>
                      <div style={{ fontSize: '12px', color: '#6E2A0B', marginBottom: '10px' }}>
                        <strong>Division Unit:</strong> {sc.divisionUnit}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '12px' }}>
                        {sc.startingFocus.map((focus, idx) => (
                          <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#4F3A30' }}>
                            <CheckCircle2 size={13} color="#B84A14" /> {focus}
                          </div>
                        ))}
                      </div>
                      {sc.href && (
                        <DevotionalLink
                          href={sc.href}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontSize: '13px',
                            fontWeight: 600,
                            color: '#B84A14',
                            textDecoration: 'none',
                          }}
                        >
                          Open Live Preview <ArrowRight size={14} />
                        </DevotionalLink>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: 7-Block Sloka Standard */}
        <section>
          <h2 className={styles.serifHeading} style={{ fontSize: '26px', fontWeight: 700, color: '#24140E', margin: '0 0 16px' }}>
            3. Standardized 7-Block Anatomy for Every Sloka Page
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '14px' }}>
            {SLOKA_ANATOMY_BLOCKS.map((b) => (
              <div
                key={b.step}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '14px',
                  padding: '18px',
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#B84A14', marginBottom: '5px' }}>
                  BLOCK {b.step} · {b.sanskritLabel}
                </div>
                <div style={{ fontWeight: 700, fontSize: '16px', color: '#24140E', marginBottom: '6px' }}>{b.title}</div>
                <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.6, color: '#4F3A30' }}>{b.purpose}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
