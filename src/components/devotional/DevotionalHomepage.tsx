'use client';

import React, { useState, useMemo } from 'react';
import styles from './devotional.module.css';
import { DevotionalLink } from './DevotionalContext';
import {
  GITA_CHAPTERS,
  SLOKA_DEEP_DIVES,
  SACRED_CONCEPTS,
  DEVOTIONAL_PLATFORM_FAQS,
  YogaPath,
  SlokaDeepDive,
} from '@/data/devotional/bhagavad-gita';
import {
  DIGITAL_NALANDA_WINGS,
  MAHAPURANAS_CATALOG,
  ECOSYSTEM_SAMPLE_SLOKAS,
} from '@/data/devotional/ecosystem';
import { DEVOTIONAL_HIERARCHY_LEVELS } from '@/lib/devotional/hierarchy';
import {
  ArrowRight,
  BookOpen,
  Search,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Flame,
  Library,
  Compass,
  MessageCircleHeart,
  ScrollText,
  GitBranch,
} from 'lucide-react';

type SpotlightKey = 'gita-2-47' | 'shiva-purana' | 'ramayana' | 'mahabharata';

export default function DevotionalHomepage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [wingFilter, setWingFilter] = useState<'All' | 'Itihasa & Gita' | 'Mahapuranas' | 'Vedas'>('All');
  const [selectedYoga, setSelectedYoga] = useState<'All' | YogaPath>('All');
  const [spotlightKey, setSpotlightKey] = useState<SpotlightKey>('gita-2-47');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const visibleWings = useMemo(() => {
    if (wingFilter === 'All') return DIGITAL_NALANDA_WINGS;
    return DIGITAL_NALANDA_WINGS.filter((w) => w.category === wingFilter);
  }, [wingFilter]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const wingMatches = DIGITAL_NALANDA_WINGS.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.tagline.toLowerCase().includes(q) ||
        w.description.toLowerCase().includes(q) ||
        w.highlights.some((h) => h.toLowerCase().includes(q))
    ).map((w) => ({
      title: w.title,
      subtitle: `${w.category} · ${w.divisionsLabel}`,
      href: w.href,
    }));

    const puranaMatches = MAHAPURANAS_CATALOG.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.tradition.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q)
    ).map((p) => ({
      title: p.title,
      subtitle: `Mahapurana · ${p.divisionsCount}`,
      href: p.href,
    }));

    const gitaMatches = GITA_CHAPTERS.filter(
      (c) =>
        c.transliteration.toLowerCase().includes(q) ||
        c.englishTitle.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        `chapter ${c.number}`.includes(q)
    )
      .slice(0, 4)
      .map((c) => ({
        title: `Bhagavad Gita Ch. ${c.number}: ${c.transliteration}`,
        subtitle: `${c.englishTitle} · ${c.verseCount} Slokas`,
        href: `/bhagavad-gita/${c.slug}`,
      }));

    return [...wingMatches, ...puranaMatches, ...gitaMatches].slice(0, 6);
  }, [searchQuery]);

  const filteredChapters = useMemo(() => {
    if (selectedYoga === 'All') return GITA_CHAPTERS;
    return GITA_CHAPTERS.filter((ch) => ch.yogaPath === selectedYoga);
  }, [selectedYoga]);

  const spotlightMap: Record<SpotlightKey, { sloka: SlokaDeepDive; href: string; image: string; badge: string }> = {
    'gita-2-47': {
      sloka: SLOKA_DEEP_DIVES[0],
      href: '/bhagavad-gita/chapter-2/sloka-47',
      image: '/images/devotional/bhagavad-gita-art.jpg',
      badge: 'Bhagavad Gita · Karma Yoga',
    },
    'shiva-purana': {
      sloka: ECOSYSTEM_SAMPLE_SLOKAS['shiva-purana'],
      href: '/shiva-purana-sample',
      image: '/images/devotional/shiva-purana-art.jpg',
      badge: 'Shiva Mahapurana · Vidyeshvara Samhita',
    },
    ramayana: {
      sloka: ECOSYSTEM_SAMPLE_SLOKAS.ramayana,
      href: '/ramayana-sample',
      image: '/images/devotional/ramayana-art.jpg',
      badge: 'Valmiki Ramayana · Yuddha Kanda',
    },
    mahabharata: {
      sloka: SLOKA_DEEP_DIVES.find((s) => s.scriptureSlug === 'mahabharata') || SLOKA_DEEP_DIVES[0],
      href: '/mahabharata-sample',
      image: '/images/devotional/mahabharata-art.jpg',
      badge: 'Mahabharata · Yaksha Prashna',
    },
  };

  const activeSpotlight = spotlightMap[spotlightKey];

  return (
    <div>
      {/* 1. DIGITAL NALANDA HERO WITH SANCTUARY ARTWORK */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#1E0F09',
          color: '#FFF8EC',
          borderBottom: '2px solid #9A6427',
        }}
      >
        {/* Background Hero Artwork */}
        <img
          src="/images/devotional/digital-nalanda-hero.jpg"
          alt="Digital Nalanda Sacred Manuscript Library Sanctuary"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.44,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(24, 11, 6, 0.72) 0%, rgba(36, 18, 11, 0.78) 55%, rgba(25, 12, 7, 0.94) 100%)',
          }}
        />

        <div
          className={styles.container}
          style={{
            position: 'relative',
            zIndex: 2,
            paddingTop: '62px',
            paddingBottom: '66px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(255, 248, 236, 0.1)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(230, 193, 122, 0.42)',
              borderRadius: '999px',
              padding: '6px 15px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#FCD9A8',
              marginBottom: '20px',
            }}
          >
            <Flame size={14} color="#F59E0B" />
            <span>Digital Nalanda · A Living Sanctuary of Sanatana Dharma</span>
          </div>

          <h1
            className={styles.serifHeading}
            style={{
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.1,
              color: '#FFFDF8',
              maxWidth: '900px',
              margin: '0 auto 18px',
              textShadow: '0 4px 24px rgba(0,0,0,0.45)',
            }}
          >
            The Digital Nalanda for Sacred Scriptures, Puranas &amp; Vedas
          </h1>

          <p
            style={{
              fontSize: 'clamp(15px, 1.6vw, 18px)',
              lineHeight: 1.7,
              color: '#EFE1CC',
              maxWidth: '720px',
              margin: '0 auto 28px',
            }}
          >
            Discover every sacred tradition in one calm, searchable sanctuary—from{' '}
            <strong style={{ color: '#FFE5B4' }}>Shrimad Bhagavad Gita</strong> and{' '}
            <strong style={{ color: '#FFE5B4' }}>Valmiki Ramayana</strong> to{' '}
            <strong style={{ color: '#FFE5B4' }}>Shiva Purana, 18 Mahapuranas, Mahabharata &amp; Four Vedas</strong>—explained sloka by sloka with real-life examples, references, FAQs, and seeker reflections.
          </p>

          {/* Unified Digital Nalanda Search */}
          <div
            style={{
              maxWidth: '620px',
              margin: '0 auto 22px',
              position: 'relative',
              textAlign: 'left',
            }}
          >
            <Search
              size={18}
              color="#7C665A"
              style={{ position: 'absolute', left: '16px', top: '16px', zIndex: 3 }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Digital Nalanda: Gita, Ramayana, Shiva Purana, Vedas, Dharma..."
              style={{
                width: '100%',
                padding: '15px 18px 15px 46px',
                borderRadius: '14px',
                border: '1.5px solid rgba(230, 193, 122, 0.55)',
                background: 'rgba(255, 253, 249, 0.97)',
                fontSize: '14.5px',
                color: '#24140E',
                boxShadow: '0 14px 36px rgba(0, 0, 0, 0.35)',
                outline: 'none',
              }}
            />

            {searchQuery.trim().length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  right: 0,
                  background: '#FFFDF9',
                  border: '1px solid #E8DEC9',
                  borderRadius: '14px',
                  boxShadow: '0 20px 44px rgba(20, 10, 6, 0.32)',
                  padding: '8px',
                  zIndex: 40,
                }}
              >
                {searchResults.length > 0 ? (
                  searchResults.map((res, idx) => (
                    <DevotionalLink
                      key={idx}
                      href={res.href}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '10px',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        textDecoration: 'none',
                        color: '#24140E',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{res.title}</div>
                        <div style={{ fontSize: '12px', color: '#7C665A' }}>{res.subtitle}</div>
                      </div>
                      <ArrowRight size={15} color="#B84A14" />
                    </DevotionalLink>
                  ))
                ) : (
                  <div style={{ padding: '12px 14px', fontSize: '13.5px', color: '#6E584D' }}>
                    No matching scripture found for “{searchQuery}”. Try “Shiva”, “Ramayana”, “Gita”, or “Veda”.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Quick Scripture Portal Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              marginBottom: '28px',
            }}
          >
            {[
              { label: 'Bhagavad Gita (Start Here)', href: '/bhagavad-gita' },
              { label: 'Valmiki Ramayana', href: '/ramayana' },
              { label: 'Shiva & 18 Puranas', href: '/puranas' },
              { label: 'Mahabharata', href: '/mahabharata-sample' },
              { label: 'Four Vedas & Upanishads', href: '/vedas' },
              { label: 'Full Catalog', href: '/scriptures' },
            ].map((pill) => (
              <DevotionalLink
                key={pill.href}
                href={pill.href}
                style={{
                  textDecoration: 'none',
                  fontSize: '12.5px',
                  fontWeight: 600,
                  color: '#FFF8EC',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(230, 193, 122, 0.35)',
                  padding: '7px 14px',
                  borderRadius: '999px',
                  backdropFilter: 'blur(6px)',
                }}
              >
                {pill.label}
              </DevotionalLink>
            ))}
          </div>

          {/* Primary Actions */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            <DevotionalLink href="/scriptures" className={styles.btnPrimary}>
              <Library size={17} /> Enter Digital Nalanda Library <ArrowRight size={16} />
            </DevotionalLink>
            <DevotionalLink
              href="/bhagavad-gita/chapter-2/sloka-47"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 248, 236, 0.14)',
                color: '#FFE5B4',
                border: '1.5px solid rgba(230, 193, 122, 0.55)',
                padding: '12px 22px',
                borderRadius: '10px',
                fontSize: '14.5px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ScrollText size={17} /> Experience a Sloka Page
            </DevotionalLink>
          </div>
        </div>
      </section>

      {/* 2. SIX WINGS OF DIGITAL NALANDA — VISUAL ECOSYSTEM GRID */}
      <section style={{ padding: '72px 0', background: '#FBF7F0' }}>
        <div className={styles.container}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
              marginBottom: '30px',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: '#B84A14', marginBottom: '6px' }}>
                A COMPLETE DEVOTIONAL ECOSYSTEM
              </div>
              <h2
                className={styles.serifHeading}
                style={{ fontSize: 'clamp(26px, 3.4vw, 38px)', fontWeight: 700, margin: '0 0 8px', color: '#24140E' }}
              >
                Explore the Sacred Halls of Digital Nalanda
              </h2>
              <p style={{ margin: 0, fontSize: '15px', color: '#5A4439', maxWidth: '640px', lineHeight: 1.6 }}>
                Every major scripture family has its own dedicated wing—beginning with Shrimad Bhagavad Gita and spanning Valmiki Ramayana, Mahabharata, Shiva Purana, all 18 Mahapuranas, Vedas, and Upanishads.
              </p>
            </div>

            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                gap: '6px',
                background: '#F2E9DA',
                border: '1px solid #E3D6BF',
                padding: '5px',
                borderRadius: '12px',
              }}
            >
              {(['All', 'Itihasa & Gita', 'Mahapuranas', 'Vedas'] as const).map((tab) => {
                const active = wingFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setWingFilter(tab)}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: active ? '#24120B' : 'transparent',
                      color: active ? '#FFF8EC' : '#5A4439',
                    }}
                  >
                    {tab === 'All' ? 'All Wings' : tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Rich Illustrated Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: '22px',
            }}
          >
            {visibleWings.map((wing) => {
              const isFlagship = wing.status === 'Flagship Live';
              return (
                <DevotionalLink
                  key={wing.slug}
                  href={wing.href}
                  className={styles.cardHover}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#FFFFFF',
                    border: isFlagship ? '1.5px solid #D99B52' : '1px solid #E8DEC9',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    textDecoration: 'none',
                    color: 'inherit',
                  }}
                >
                  {/* Visual Artwork Header */}
                  <div style={{ position: 'relative', height: '196px', overflow: 'hidden', background: '#24120B' }}>
                    <img
                      src={wing.image}
                      alt={wing.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(20,10,6,0.08) 0%, rgba(20,10,6,0.78) 100%)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '14px',
                        left: '14px',
                        right: '14px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: isFlagship ? '#B84A14' : 'rgba(36, 18, 11, 0.85)',
                          color: '#FFF8EC',
                          border: '1px solid rgba(230, 193, 122, 0.45)',
                        }}
                      >
                        {wing.status}
                      </span>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(255, 253, 249, 0.92)',
                          color: '#24140E',
                        }}
                      >
                        {wing.divisionsLabel}
                      </span>
                    </div>

                    <div style={{ position: 'absolute', bottom: '14px', left: '16px', right: '16px', color: '#FFF8EC' }}>
                      <div style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '13.5px', color: '#FFE5B4' }}>
                        {wing.sanskritTitle}
                      </div>
                      <h3 className={styles.serifHeading} style={{ fontSize: '22px', fontWeight: 700, margin: 0 }}>
                        {wing.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body */}
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 700, color: '#B84A14', marginBottom: '6px' }}>
                      {wing.tagline} · {wing.versesLabel}
                    </div>
                    <p style={{ margin: '0 0 14px', fontSize: '13.5px', lineHeight: 1.65, color: '#4F3A30', flex: 1 }}>
                      {wing.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                      {wing.highlights.map((h, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: '11.5px',
                            background: '#FBF7F0',
                            border: '1px solid #EAE0D0',
                            color: '#5A4439',
                            padding: '4px 9px',
                            borderRadius: '7px',
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>

                    <div
                      style={{
                        paddingTop: '12px',
                        borderTop: '1px solid #F1E8D9',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '13.5px',
                        fontWeight: 600,
                        color: '#B84A14',
                      }}
                    >
                      <span>Enter {wing.title}</span>
                      <ArrowRight size={15} />
                    </div>
                  </div>
                </DevotionalLink>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. MAHA-PURANAS GALLERY (SHIVA PURANA, BHAGAVATAM, DEVI, VISHNU, GARUDA, SKANDA) */}
      <section
        style={{
          padding: '68px 0',
          background: '#F4EDE0',
          borderTop: '1px solid #E6D9C2',
          borderBottom: '1px solid #E6D9C2',
        }}
      >
        <div className={styles.container}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '16px',
              marginBottom: '28px',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: '#B84A14', marginBottom: '6px' }}>
                PURANIC TREASURY · SHAIVA · VAISHNAVA · SHAKTA
              </div>
              <h2
                className={styles.serifHeading}
                style={{ fontSize: 'clamp(25px, 3vw, 35px)', fontWeight: 700, margin: '0 0 8px', color: '#24140E' }}
              >
                Shiva Purana &amp; The Mahapuranas Archive
              </h2>
              <p style={{ margin: 0, fontSize: '14.5px', color: '#5A4439', maxWidth: '620px' }}>
                Sacred stories, Jyotirlinga traditions, Navadha Bhakti, and cosmic wisdom organized cleanly by Samhita, Skandha, and Khanda.
              </p>
            </div>
            <DevotionalLink href="/puranas" className={styles.btnSecondary}>
              Open Puranas Wing <ArrowRight size={15} />
            </DevotionalLink>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '16px',
            }}
          >
            {MAHAPURANAS_CATALOG.map((p) => (
              <DevotionalLink
                key={p.slug}
                href={p.href}
                className={styles.cardHover}
                style={{
                  display: 'flex',
                  gap: '14px',
                  alignItems: 'flex-start',
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '16px',
                  padding: '16px',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '12px',
                    objectFit: 'cover',
                    flexShrink: 0,
                    border: '1px solid #E8DEC9',
                  }}
                />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#B84A14', marginBottom: '2px' }}>
                    {p.tradition.toUpperCase()} · {p.divisionsCount}
                  </div>
                  <h3 className={styles.serifHeading} style={{ fontSize: '17.5px', fontWeight: 700, margin: '0 0 4px', color: '#24140E' }}>
                    {p.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.55, color: '#5A4439' }}>
                    {p.summary}
                  </p>
                </div>
              </DevotionalLink>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONTEMPLATION SPOTLIGHT — PREVIEW THE FINAL SLOKA EXPERIENCE */}
      <section style={{ padding: '72px 0', background: '#FBF7F0' }}>
        <div className={styles.container}>
          <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 28px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: '#B84A14', marginBottom: '6px' }}>
              INSIDE EVERY VERSE PAGE
            </div>
            <h2
              className={styles.serifHeading}
              style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', fontWeight: 700, margin: '0 0 10px', color: '#24140E' }}
            >
              Feel the Depth of a Single Sloka
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: '14.5px', color: '#5A4439', lineHeight: 1.65 }}>
              Select any scripture below to preview how Digital Nalanda presents a sloka—before stepping into the full immersive Sloka Reading &amp; Satsanga page.
            </p>

            <div style={{ display: 'inline-flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }}>
              {[
                { key: 'gita-2-47' as SpotlightKey, label: 'Bhagavad Gita 2.47' },
                { key: 'shiva-purana' as SpotlightKey, label: 'Shiva Purana · Namah Shivaya' },
                { key: 'ramayana' as SpotlightKey, label: 'Valmiki Ramayana 6.18.33' },
                { key: 'mahabharata' as SpotlightKey, label: 'Mahabharata · Yaksha Prashna' },
              ].map((item) => {
                const active = spotlightKey === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSpotlightKey(item.key)}
                    style={{
                      padding: '9px 15px',
                      borderRadius: '999px',
                      border: active ? '1.5px solid #B84A14' : '1px solid #DFCFAF',
                      background: active ? '#B84A14' : '#FFFFFF',
                      color: active ? '#FFFFFF' : '#3E2B22',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spotlight Card */}
          <div
            style={{
              background: '#24120B',
              color: '#FFF8EC',
              borderRadius: '24px',
              overflow: 'hidden',
              border: '1px solid rgba(230, 193, 122, 0.35)',
              boxShadow: '0 22px 48px rgba(36, 18, 11, 0.16)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            }}
          >
            <div style={{ position: 'relative', minHeight: '280px' }}>
              <img
                src={activeSpotlight.image}
                alt={activeSpotlight.sloka.scriptureName}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, rgba(24,11,6,0.15) 0%, rgba(24,11,6,0.88) 100%)',
                }}
              />
              <div style={{ position: 'absolute', bottom: '22px', left: '24px', right: '24px' }}>
                <span
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: '#FFE5B4',
                    background: 'rgba(184, 74, 20, 0.85)',
                    padding: '4px 10px',
                    borderRadius: '999px',
                  }}
                >
                  {activeSpotlight.badge}
                </span>
                <div className={styles.serifHeading} style={{ fontSize: '23px', fontWeight: 700, marginTop: '10px', lineHeight: 1.25 }}>
                  {activeSpotlight.sloka.title}
                </div>
                <div style={{ fontSize: '12.5px', color: '#EBD9C2', marginTop: '6px' }}>
                  {activeSpotlight.sloka.speaker}
                </div>
              </div>
            </div>

            <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '18px' }}>
              <div>
                <div
                  style={{
                    fontFamily: "'Noto Sans Devanagari', serif",
                    fontSize: '19px',
                    lineHeight: 1.8,
                    color: '#FFE5B4',
                    marginBottom: '12px',
                  }}
                >
                  {activeSpotlight.sloka.devanagari.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
                <p style={{ margin: '0 0 14px', fontSize: '14.5px', lineHeight: 1.7, color: '#F5E6CC' }}>
                  “{activeSpotlight.sloka.translation}”
                </p>
                <div
                  style={{
                    background: 'rgba(255, 248, 236, 0.07)',
                    borderLeft: '3px solid #E6C17A',
                    padding: '10px 14px',
                    borderRadius: '0 10px 10px 0',
                    fontSize: '13px',
                    color: '#DECBB5',
                    lineHeight: 1.6,
                  }}
                >
                  <strong style={{ color: '#FFE5B4' }}>Life Example:</strong> {activeSpotlight.sloka.examples[0]?.title} —{' '}
                  {activeSpotlight.sloka.examples[0]?.story}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '12.5px', color: '#E6C17A' }}>
                  <span>{activeSpotlight.sloka.wordByWord.length} Word Meanings</span>
                  <span>•</span>
                  <span>{activeSpotlight.sloka.faqs.length} FAQs</span>
                  <span>•</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <MessageCircleHeart size={14} /> {activeSpotlight.sloka.initialComments.length} Reflections
                  </span>
                </div>
                <DevotionalLink href={activeSpotlight.href} className={styles.btnPrimary}>
                  Open Full Sloka Experience <ArrowRight size={16} />
                </DevotionalLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STARTING PILLAR — SHRIMAD BHAGAVAD GITA (18 ADHYAYAS) */}
      <section
        style={{
          padding: '68px 0',
          background: '#F4EDE0',
          borderTop: '1px solid #E6D9C2',
          borderBottom: '1px solid #E6D9C2',
        }}
      >
        <div className={styles.container}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
              marginBottom: '26px',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: '#B84A14', marginBottom: '6px' }}>
                START HERE · SHRIMAD BHAGAVAD GITA
              </div>
              <h2
                className={styles.serifHeading}
                style={{ fontSize: 'clamp(25px, 3vw, 34px)', fontWeight: 700, margin: '0 0 6px', color: '#24140E' }}
              >
                All 18 Chapters Ready to Explore
              </h2>
              <p style={{ margin: 0, fontSize: '14px', color: '#5A4439' }}>
                Beginning our Digital Nalanda journey with the 18 Adhyayas across Karma, Bhakti, and Jnana Yoga.
              </p>
            </div>

            <div
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                gap: '6px',
                background: '#EAE0D0',
                padding: '5px',
                borderRadius: '11px',
              }}
            >
              {(['All', 'Karma Yoga', 'Bhakti Yoga', 'Jnana Yoga'] as const).map((tab) => {
                const active = selectedYoga === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedYoga(tab)}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 13px',
                      fontSize: '12.5px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: active ? '#24120B' : 'transparent',
                      color: active ? '#FFF8EC' : '#5A4439',
                    }}
                  >
                    {tab === 'All' ? 'All 18' : tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '14px',
            }}
          >
            {filteredChapters.map((ch) => (
              <DevotionalLink
                key={ch.number}
                href={`/bhagavad-gita/${ch.slug}`}
                className={styles.cardHover}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '15px',
                  padding: '18px',
                  textDecoration: 'none',
                  color: 'inherit',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#B84A14', background: '#FDF0E6', padding: '3px 9px', borderRadius: '999px' }}>
                    Ch. {ch.number} · {ch.verseCount} Slokas
                  </span>
                  <span style={{ fontSize: '11.5px', color: '#7C665A', fontWeight: 600 }}>{ch.yogaPath}</span>
                </div>
                <div className={styles.serifHeading} style={{ fontSize: '17.5px', fontWeight: 700, color: '#24140E', marginBottom: '3px' }}>
                  {ch.transliteration}
                </div>
                <div style={{ fontSize: '12px', color: '#7C665A', fontWeight: 600, marginBottom: '8px' }}>{ch.englishTitle}</div>
                <p style={{ margin: '0 0 10px', fontSize: '13px', lineHeight: 1.55, color: '#4F3A30', flex: 1 }}>
                  {ch.summary}
                </p>
                <div style={{ fontSize: '12.5px', fontWeight: 600, color: '#B84A14', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  Open Chapter <ArrowRight size={13} />
                </div>
              </DevotionalLink>
            ))}
          </div>
        </div>
      </section>

      {/* 6. 5-LEVEL HIERARCHY & SACRED CONCEPTS */}
      <section style={{ padding: '68px 0', background: '#FBF7F0' }}>
        <div className={styles.container}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', marginBottom: '26px' }}>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', color: '#B84A14', marginBottom: '6px' }}>
                DIGITAL NALANDA ARCHITECTURE
              </div>
              <h2 className={styles.serifHeading} style={{ fontSize: 'clamp(25px, 3vw, 34px)', fontWeight: 700, margin: 0, color: '#24140E' }}>
                One Unified 5-Level Hierarchy for Every Scripture
              </h2>
            </div>
            <DevotionalLink href="/hierarchy" className={styles.btnSecondary}>
              <GitBranch size={16} /> Full Hierarchy Blueprint
            </DevotionalLink>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '14px',
              marginBottom: '48px',
            }}
          >
            {DEVOTIONAL_HIERARCHY_LEVELS.map((lvl) => (
              <div
                key={lvl.id}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E8DEC9',
                  borderRadius: '15px',
                  padding: '18px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '8px',
                      background: '#24120B',
                      color: '#E6C17A',
                      fontSize: '12px',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    L{lvl.level}
                  </span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#B84A14' }}>{lvl.sanskritTerm}</span>
                </div>
                <h3 className={styles.serifHeading} style={{ fontSize: '17px', fontWeight: 700, margin: '0 0 6px', color: '#24140E' }}>
                  {lvl.label}
                </h3>
                <p style={{ margin: 0, fontSize: '12.5px', lineHeight: 1.55, color: '#5A4439' }}>{lvl.description}</p>
              </div>
            ))}
          </div>

          {/* Sacred Vocabulary */}
          <div
            style={{
              background: 'linear-gradient(135deg, #24120B 0%, #3A1D12 100%)',
              color: '#FFF8EC',
              borderRadius: '22px',
              padding: '32px 28px',
              border: '1px solid rgba(230, 193, 122, 0.35)',
            }}
          >
            <div style={{ marginBottom: '22px', textAlign: 'center' }}>
              <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.1em', color: '#E6C17A', marginBottom: '4px' }}>
                FOUNDATIONAL CONCEPTS
              </div>
              <h3 className={styles.serifHeading} style={{ fontSize: '25px', fontWeight: 700, margin: 0 }}>
                Six Pillars Connecting Gita, Ramayana, Puranas &amp; Vedas
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
              {SACRED_CONCEPTS.map((c) => (
                <div
                  key={c.term}
                  style={{
                    background: 'rgba(255, 248, 236, 0.06)',
                    border: '1px solid rgba(230, 193, 122, 0.22)',
                    borderRadius: '14px',
                    padding: '16px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
                    <span style={{ fontFamily: "'Source Serif 4', serif", fontSize: '18px', fontWeight: 700, color: '#FFE5B4' }}>
                      {c.term}
                    </span>
                    <span style={{ fontFamily: "'Noto Sans Devanagari', serif", fontSize: '14px', color: '#E6C17A' }}>
                      {c.sanskrit}
                    </span>
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '13px', lineHeight: 1.55, color: '#EBD9C2' }}>{c.meaning}</p>
                  <div style={{ fontSize: '11px', color: '#E6C17A', fontWeight: 600 }}>{c.exampleRef}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PLATFORM FAQS */}
      <section style={{ padding: '0 0 72px', background: '#FBF7F0' }}>
        <div className={styles.container} style={{ maxWidth: '820px' }}>
          <h2
            className={styles.serifHeading}
            style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 700, color: '#24140E', textAlign: 'center', margin: '0 0 24px' }}
          >
            Frequently Asked Questions
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {DEVOTIONAL_PLATFORM_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: isOpen ? '1px solid #D4B483' : '1px solid #E8DEC9',
                    borderRadius: '14px',
                    overflow: 'hidden',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '17px 20px',
                      background: 'none',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#24140E',
                    }}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={18} color="#B84A14" /> : <ChevronDown size={18} color="#7C665A" />}
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 20px 18px', fontSize: '14px', lineHeight: 1.7, color: '#4F3A30' }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
