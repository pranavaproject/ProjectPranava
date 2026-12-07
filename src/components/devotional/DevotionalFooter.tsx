'use client';

import React from 'react';
import { DevotionalLink } from './DevotionalContext';
import { Flame } from 'lucide-react';

export default function DevotionalFooter() {
  return (
    <footer
      style={{
        background: 'linear-gradient(180deg, #24120B 0%, #190C07 100%)',
        color: '#F5E6CC',
        borderTop: '2px solid #8C5A24',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '56px 24px 36px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(260px, 1.8fr) repeat(auto-fit, minmax(160px, 1fr))',
            gap: '32px',
            paddingBottom: '40px',
            borderBottom: '1px solid rgba(230, 193, 122, 0.2)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: '#B84A14',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                }}
              >
                <Flame size={18} />
              </div>
              <span
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: '20px',
                  fontWeight: 700,
                  color: '#FFF8EC',
                }}
              >
                Truhetu Devotional
              </span>
            </div>
            <p
              style={{
                fontSize: '13.5px',
                lineHeight: 1.7,
                color: '#D5C3AE',
                maxWidth: '350px',
                margin: '0 0 14px',
              }}
            >
              A Digital Nalanda of Sanatana Dharma—bringing together the Bhagavad Gita, Ramayana, Mahabharata, Shiva Purana, 18 Mahapuranas, Vedas, and Upanishads with verse-by-verse depth and seeker reflections.
            </p>
            <div style={{ fontSize: '12px', color: '#E6C17A', fontWeight: 500 }}>
              devotional.truhetu.com
            </div>
          </div>

          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#E6C17A', marginBottom: '14px' }}>
              DIGITAL NALANDA WINGS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <DevotionalLink href="/scriptures" className="dev-foot-link">All Scriptures Catalog</DevotionalLink>
              <DevotionalLink href="/bhagavad-gita" className="dev-foot-link">Shrimad Bhagavad Gita</DevotionalLink>
              <DevotionalLink href="/ramayana" className="dev-foot-link">Valmiki Ramayana</DevotionalLink>
              <DevotionalLink href="/puranas" className="dev-foot-link">Shiva &amp; 18 Mahapuranas</DevotionalLink>
              <DevotionalLink href="/vedas" className="dev-foot-link">Four Vedas &amp; Upanishads</DevotionalLink>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#E6C17A', marginBottom: '14px' }}>
              FEATURED SLOKA STUDIES
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <DevotionalLink href="/bhagavad-gita/chapter-2/sloka-47" className="dev-foot-link">Gita 2.47 · Karma Yoga</DevotionalLink>
              <DevotionalLink href="/bhagavad-gita/chapter-4/sloka-7" className="dev-foot-link">Gita 4.7 · Yada Yada Hi</DevotionalLink>
              <DevotionalLink href="/mahabharata-sample" className="dev-foot-link">Mahabharata · Yaksha Prashna</DevotionalLink>
              <DevotionalLink href="/shiva-purana-sample" className="dev-foot-link">Shiva Purana · Panchakshara</DevotionalLink>
              <DevotionalLink href="/ramayana-sample" className="dev-foot-link">Ramayana · Abhaya Pradana</DevotionalLink>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.12em', color: '#E6C17A', marginBottom: '14px' }}>
              ARCHITECTURE
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13.5px' }}>
              <DevotionalLink href="/hierarchy" className="dev-foot-link">5-Level Hierarchy Plan</DevotionalLink>
              <span style={{ color: '#D5C3AE', fontSize: '12.5px' }}>• Sanskrit &amp; Padaccheda</span>
              <span style={{ color: '#D5C3AE', fontSize: '12.5px' }}>• Living Examples &amp; FAQs</span>
              <span style={{ color: '#D5C3AE', fontSize: '12.5px' }}>• Seeker Satsanga Comments</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            paddingTop: '24px',
            fontSize: '12.5px',
            color: '#B59E88',
          }}
        >
          <div>© 2026 Truhetu Devotional (devotional.truhetu.com) — Digital Nalanda of Sacred Wisdom.</div>
          <div>
            <a href="https://www.truhetu.com" style={{ color: '#E6C17A', textDecoration: 'none' }}>
              Truhetu Network ↗
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .dev-foot-link {
          color: #D5C3AE;
          text-decoration: none;
          transition: color 0.18s ease;
        }
        .dev-foot-link:hover {
          color: #FFF8EC;
        }
      `}</style>
    </footer>
  );
}
