'use client';

import React, { useState } from 'react';
import type { SlokaDeepDive } from '@/data/devotional/bhagavad-gita';
import SlokaComments from './SlokaComments';
import {
  BookOpen,
  Lightbulb,
  Link2,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Languages,
  Sparkles,
  Eye,
  Type,
  Compass,
  HeartHandshake,
} from 'lucide-react';

interface SlokaDeepDiveViewProps {
  sloka: SlokaDeepDive;
  compactHeader?: boolean;
  bannerImage?: string;
}

function resolveBannerImage(sloka: SlokaDeepDive, customImage?: string): string {
  if (customImage) return customImage;
  const name = sloka.scriptureName.toLowerCase();
  if (name.includes('shiva')) return '/images/devotional/shiva-purana-art.jpg';
  if (name.includes('ramayana')) return '/images/devotional/ramayana-art.jpg';
  if (name.includes('mahabharata')) return '/images/devotional/mahabharata-art.jpg';
  return '/images/devotional/bhagavad-gita-art.jpg';
}

export default function SlokaDeepDiveView({
  sloka,
  compactHeader = false,
  bannerImage,
}: SlokaDeepDiveViewProps) {
  const [showIast, setShowIast] = useState(true);
  const [chantingMode, setChantingMode] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);

  const heroImg = resolveBannerImage(sloka, bannerImage);
  const bodyFontSize = largeText ? '17.5px' : '15.5px';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* 1. IMMERSIVE SANCTUM VERSE CENTERPIECE */}
      <article
        id="verse"
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '24px',
          background: '#1E0F09',
          color: '#FFF8EC',
          border: '1px solid rgba(230, 193, 122, 0.42)',
          boxShadow: '0 24px 56px rgba(36, 18, 11, 0.2)',
        }}
      >
        {/* Subtle Atmospheric Scripture Artwork */}
        <img
          src={heroImg}
          alt={sloka.scriptureName}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: chantingMode ? 0.14 : 0.26,
            transition: 'opacity 0.3s ease',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(24,11,6,0.74) 0%, rgba(36,18,11,0.88) 55%, rgba(24,11,6,0.96) 100%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, padding: compactHeader ? '28px 26px' : '40px 36px' }}>
          {/* Top Bar & Reader Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '22px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontSize: '11.5px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: 'rgba(184, 74, 20, 0.85)',
                  color: '#FFF8EC',
                  border: '1px solid rgba(230, 193, 122, 0.4)',
                  padding: '5px 12px',
                  borderRadius: '999px',
                }}
              >
                {sloka.scriptureName} · {sloka.divisionLabel}
              </span>
              <span style={{ fontSize: '12.5px', color: '#E6C17A', fontWeight: 600 }}>
                Sloka {sloka.slokaNumber}
              </span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                onClick={() => setChantingMode(!chantingMode)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: chantingMode ? '#B84A14' : 'rgba(255,255,255,0.09)',
                  color: '#FFF8EC',
                  border: '1px solid rgba(230, 193, 122, 0.32)',
                  borderRadius: '8px',
                  padding: '6px 11px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Eye size={13} />
                {chantingMode ? 'Chanting Focus On' : 'Chanting Focus'}
              </button>

              <button
                type="button"
                onClick={() => setLargeText(!largeText)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: largeText ? '#B84A14' : 'rgba(255,255,255,0.09)',
                  color: '#FFF8EC',
                  border: '1px solid rgba(230, 193, 122, 0.32)',
                  borderRadius: '8px',
                  padding: '6px 11px',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Type size={13} />
                {largeText ? 'A+' : 'A'}
              </button>

              <button
                type="button"
                onClick={() => setShowIast(!showIast)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'rgba(255,255,255,0.09)',
                  color: '#F5E6CC',
                  border: '1px solid rgba(230, 193, 122, 0.32)',
                  borderRadius: '8px',
                  padding: '6px 11px',
                  fontSize: '12px',
                  fontWeight: 500,
                  cursor: 'pointer',
                }}
              >
                <Languages size={13} />
                {showIast ? 'Hide IAST' : 'Show IAST'}
              </button>
            </div>
          </div>

          <h1
            style={{
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: compactHeader ? '24px' : 'clamp(26px, 3.6vw, 36px)',
              fontWeight: 700,
              color: '#FFFDF8',
              margin: '0 0 10px',
              lineHeight: 1.2,
            }}
          >
            {sloka.title}
          </h1>
          <p style={{ margin: '0 0 26px', fontSize: '14px', color: '#EBD9C2', lineHeight: 1.65, maxWidth: '720px' }}>
            <strong style={{ color: '#FFE5B4' }}>{sloka.speaker}</strong> — {sloka.contextNote}
          </p>

          {/* Ornamental Verse Sanctuary */}
          <div
            style={{
              background: 'rgba(255, 248, 236, 0.06)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(230, 193, 122, 0.34)',
              borderRadius: '18px',
              padding: chantingMode ? '34px 24px' : '28px 22px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '13px', color: '#E6C17A', letterSpacing: '0.28em', marginBottom: '14px' }}>
              ❖ ॐ ❖
            </div>

            <div
              style={{
                fontFamily: "'Noto Sans Devanagari', 'Source Serif 4', serif",
                fontSize: chantingMode
                  ? 'clamp(22px, 3vw, 29px)'
                  : largeText
                  ? 'clamp(21px, 2.8vw, 27px)'
                  : 'clamp(19px, 2.5vw, 24px)',
                fontWeight: 600,
                lineHeight: 1.95,
                color: '#FFE5B4',
              }}
            >
              {sloka.devanagari.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>

            {showIast && (
              <div
                style={{
                  marginTop: '16px',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(230, 193, 122, 0.2)',
                  fontSize: largeText ? '16px' : '15px',
                  fontStyle: 'italic',
                  lineHeight: 1.8,
                  color: '#EBD9C2',
                }}
              >
                {sloka.iast.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            )}

            <div style={{ fontSize: '12px', color: '#E6C17A', letterSpacing: '0.28em', marginTop: '14px' }}>
              ❖
            </div>
          </div>

          {/* Essential Translation */}
          <div
            style={{
              marginTop: '22px',
              background: 'rgba(184, 74, 20, 0.22)',
              borderLeft: '4px solid #E6C17A',
              borderRadius: '0 14px 14px 0',
              padding: '18px 22px',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.11em', color: '#E6C17A', marginBottom: '6px' }}>
              ESSENTIAL TRANSLATION · SARALARTHA
            </div>
            <p
              style={{
                margin: 0,
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontSize: largeText ? '19.5px' : '18px',
                lineHeight: 1.65,
                color: '#FFFDF8',
                fontWeight: 500,
              }}
            >
              “{sloka.translation}”
            </p>
          </div>
        </div>
      </article>

      {/* 2. EDITORIAL READING FLOW + STICKY VERSE COMPANION */}
      <div className="sloka-reading-grid">
        {/* Main Contemplative Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
          {/* Padaccheda (Word-by-Word) */}
          <section
            id="padaccheda"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E8DEC9',
              borderRadius: '20px',
              padding: '26px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '6px' }}>
              <Sparkles size={18} color="#B84A14" />
              <h2
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#24140E',
                  margin: 0,
                }}
              >
                Word-by-Word Meaning (Padaccheda)
              </h2>
            </div>
            <p style={{ margin: '0 0 16px', fontSize: '13px', color: '#7C665A' }}>
              Tap or hover any Sanskrit word to focus on its root meaning.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
                gap: '10px',
              }}
            >
              {sloka.wordByWord.map((item, idx) => {
                const isSelected = activeWordIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveWordIdx(isSelected ? null : idx)}
                    style={{
                      textAlign: 'left',
                      background: isSelected ? '#FDF0E6' : '#FBF7F0',
                      border: isSelected ? '1.5px solid #B84A14' : '1px solid #ECE1CE',
                      borderRadius: '12px',
                      padding: '13px 15px',
                      cursor: 'pointer',
                      transition: 'all 0.16s ease',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Noto Sans Devanagari', serif",
                        fontSize: '16px',
                        fontWeight: 700,
                        color: '#8C3308',
                      }}
                    >
                      {item.word}
                    </div>
                    <div style={{ fontSize: '12px', fontStyle: 'italic', color: '#7C665A', marginBottom: '5px' }}>
                      {item.transliteration}
                    </div>
                    <div style={{ fontSize: '13.5px', color: '#24140E', lineHeight: 1.5 }}>{item.meaning}</div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Detailed Commentary (Bhavartha) */}
          <section
            id="bhavartha"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E8DEC9',
              borderRadius: '20px',
              padding: '30px 28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '16px' }}>
              <BookOpen size={19} color="#B84A14" />
              <h2
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: '23px',
                  fontWeight: 700,
                  color: '#24140E',
                  margin: 0,
                }}
              >
                Detailed Explanation (Bhavartha)
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {sloka.detailedExplanation.map((para, i) => (
                <p
                  key={i}
                  className={i === 0 ? 'sloka-dropcap' : undefined}
                  style={{
                    margin: 0,
                    fontSize: bodyFontSize,
                    lineHeight: 1.85,
                    color: '#34231B',
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          </section>

          {/* Living Examples + Quiet Contemplation */}
          <section
            id="examples"
            style={{
              background: '#FDF8EE',
              border: '1px solid #E6D3B0',
              borderRadius: '20px',
              padding: '28px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '16px' }}>
              <Lightbulb size={19} color="#A97424" />
              <h2
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: '23px',
                  fontWeight: 700,
                  color: '#24140E',
                  margin: 0,
                }}
              >
                Living the Verse Today (Real-Life Examples)
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '18px' }}>
              {sloka.examples.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid #EADDC2',
                    borderLeft: '4px solid #C85A17',
                    borderRadius: '0 14px 14px 0',
                    padding: '18px 20px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#A97424',
                      marginBottom: '5px',
                    }}
                  >
                    {ex.context}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Source Serif 4', Georgia, serif",
                      fontWeight: 700,
                      fontSize: '18px',
                      color: '#24140E',
                      marginBottom: '6px',
                    }}
                  >
                    {ex.title}
                  </div>
                  <p style={{ margin: 0, fontSize: '14.5px', lineHeight: 1.75, color: '#4F3A30' }}>
                    {ex.story}
                  </p>
                </div>
              ))}
            </div>

            {/* Quiet Contemplation Prompt */}
            <div
              style={{
                background: 'rgba(184, 74, 20, 0.08)',
                border: '1px dashed #D39B6A',
                borderRadius: '14px',
                padding: '16px 18px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <HeartHandshake size={20} color="#B84A14" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ fontSize: '13.5px', lineHeight: 1.65, color: '#4F3A30' }}>
                <strong style={{ color: '#8C3308' }}>Pause &amp; Contemplate:</strong> Before scrolling further, recall one situation in your week where this teaching could bring steadiness or warmth—and feel free to share it in the Satsanga comments below.
              </div>
            </div>
          </section>

          {/* Scriptural Cross-References */}
          <section
            id="references"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E8DEC9',
              borderRadius: '20px',
              padding: '26px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '16px' }}>
              <Link2 size={19} color="#B84A14" />
              <h2
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#24140E',
                  margin: 0,
                }}
              >
                Cross-Scripture Echoes &amp; References
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {sloka.references.map((ref, i) => (
                <div
                  key={i}
                  style={{
                    background: '#FBF7F0',
                    border: '1px solid #ECE1CE',
                    borderRadius: '14px',
                    padding: '16px 18px',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px', marginBottom: '6px' }}>
                    <span style={{ fontWeight: 700, fontSize: '15px', color: '#24140E' }}>{ref.scripture}</span>
                    <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#B84A14' }}>{ref.citation}</span>
                  </div>
                  <div
                    style={{
                      fontFamily: "'Noto Sans Devanagari', serif",
                      fontSize: '15px',
                      color: '#6E2A0B',
                      marginBottom: '6px',
                    }}
                  >
                    {ref.sanskritOrQuote}
                  </div>
                  <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.65, color: '#4F3A30' }}>
                    {ref.connection}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Verse FAQs */}
          <section
            id="faqs"
            style={{
              background: '#FFFFFF',
              border: '1px solid #E8DEC9',
              borderRadius: '20px',
              padding: '26px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginBottom: '16px' }}>
              <HelpCircle size={19} color="#B84A14" />
              <h2
                style={{
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#24140E',
                  margin: 0,
                }}
              >
                Common Seeker Questions (FAQs)
              </h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {sloka.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      background: isOpen ? '#FDF8EE' : '#FBF7F0',
                      border: isOpen ? '1px solid #E0C79B' : '1px solid #ECE1CE',
                      borderRadius: '13px',
                      overflow: 'hidden',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '15px 18px',
                        background: 'none',
                        border: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        textAlign: 'left',
                        cursor: 'pointer',
                        fontSize: '14.5px',
                        fontWeight: 600,
                        color: '#24140E',
                      }}
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp size={16} color="#B84A14" /> : <ChevronDown size={16} color="#7C665A" />}
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 18px 16px', fontSize: '14px', lineHeight: 1.7, color: '#4F3A30' }}>
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Community Reflections */}
          <SlokaComments
            slokaId={sloka.id}
            slokaLabel={`${sloka.scriptureName} ${sloka.slokaNumber}`}
            initialComments={sloka.initialComments}
          />
        </div>

        {/* Sticky Verse Companion Sidebar (Desktop) */}
        <aside className="sloka-companion-aside">
          <div
            style={{
              position: 'sticky',
              top: '108px',
              background: '#FFFFFF',
              border: '1px solid #E8DEC9',
              borderRadius: '18px',
              padding: '20px',
              boxShadow: '0 8px 24px rgba(36, 20, 14, 0.04)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '7px', fontSize: '11.5px', fontWeight: 700, color: '#B84A14', letterSpacing: '0.09em', marginBottom: '12px' }}>
              <Compass size={14} /> VERSE COMPANION
            </div>

            <div style={{ fontFamily: "'Source Serif 4', serif", fontWeight: 700, fontSize: '16px', color: '#24140E', marginBottom: '4px' }}>
              {sloka.scriptureName}
            </div>
            <div style={{ fontSize: '12.5px', color: '#7C665A', marginBottom: '14px' }}>
              {sloka.divisionLabel} · Sloka {sloka.slokaNumber}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', borderTop: '1px solid #F1E8D9', paddingTop: '12px' }}>
              {[
                { id: '#verse', label: '01. Sacred Verse & Meaning' },
                { id: '#padaccheda', label: `02. Padaccheda (${sloka.wordByWord.length} words)` },
                { id: '#bhavartha', label: '03. Detailed Explanation' },
                { id: '#examples', label: `04. Real-Life Examples (${sloka.examples.length})` },
                { id: '#references', label: `05. Scriptural Echoes (${sloka.references.length})` },
                { id: '#faqs', label: `06. Verse FAQs (${sloka.faqs.length})` },
                { id: '#comments', label: `07. Satsanga Comments (${sloka.initialComments.length}+)` },
              ].map((nav) => (
                <a
                  key={nav.id}
                  href={nav.id}
                  className="sloka-aside-link"
                  style={{
                    fontSize: '13px',
                    fontWeight: 500,
                    color: '#4F3A30',
                    textDecoration: 'none',
                    padding: '7px 10px',
                    borderRadius: '8px',
                  }}
                >
                  {nav.label}
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        .sloka-reading-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 265px;
          gap: 24px;
          align-items: start;
        }
        .sloka-dropcap::first-letter {
          font-family: 'Source Serif 4', Georgia, serif;
          float: left;
          font-size: 3.1em;
          line-height: 0.85;
          padding-right: 10px;
          padding-top: 4px;
          color: #B84A14;
          font-weight: 700;
        }
        .sloka-aside-link:hover {
          background: #FDF0E6;
          color: #B84A14 !important;
        }
        @media (max-width: 960px) {
          .sloka-reading-grid {
            grid-template-columns: 1fr;
          }
          .sloka-companion-aside {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
