'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { DevotionalLink, useDevotionalBasePath } from './DevotionalContext';
import { Flame, BookOpen, Menu, X, ChevronDown, Library } from 'lucide-react';

export default function DevotionalHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [libraryOpen, setLibraryOpen] = useState(false);
  const pathname = usePathname() || '';
  const basePath = useDevotionalBasePath();

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Bhagavad Gita', href: '/bhagavad-gita' },
    { label: 'Ramayana', href: '/ramayana' },
    { label: 'Puranas', href: '/puranas' },
    { label: 'Vedas & Upanishads', href: '/vedas' },
    { label: 'Hierarchy', href: '/hierarchy' },
  ];

  const isActive = (href: string) => {
    const normalized = pathname.replace(/^\/en/, '') || '/';
    if (href === '/') {
      return normalized === '/' || normalized === '/devotional';
    }
    return normalized === href || normalized === `${basePath}${href}` || normalized.startsWith(`${href}/`) || normalized.startsWith(`${basePath}${href}/`);
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 90,
        background: 'rgba(251, 247, 240, 0.96)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid #E8DEC9',
      }}
    >
      {/* Sacred Digital Nalanda Invocation Strip */}
      <div
        style={{
          background: 'linear-gradient(90deg, #24120B 0%, #3A1D12 50%, #24120B 100%)',
          color: '#F5E6CC',
          fontSize: '12px',
          padding: '6px 16px',
          textAlign: 'center',
          letterSpacing: '0.03em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ color: '#E6C17A', fontWeight: 600 }}>सा विद्या या विमुक्तये</span>
        <span style={{ opacity: 0.45 }}>•</span>
        <span>Digital Nalanda of Sacred Wisdom · devotional.truhetu.com</span>
        <span style={{ opacity: 0.45 }}>•</span>
        <span style={{ color: '#FCD9A8' }}>Gita · Ramayana · Mahabharata · Puranas · Vedas</span>
      </div>

      {/* Main Devotional Navigation */}
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '11px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <DevotionalLink
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #B84A14 0%, #7F2D06 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFF8EC',
              boxShadow: '0 4px 12px rgba(184, 74, 20, 0.25)',
            }}
          >
            <Flame size={20} strokeWidth={2.2} />
          </div>
          <div>
            <div
              style={{
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontWeight: 700,
                fontSize: '19px',
                lineHeight: 1.1,
                color: '#24140E',
                letterSpacing: '-0.02em',
              }}
            >
              Truhetu <span style={{ color: '#B84A14' }}>Devotional</span>
            </div>
            <div style={{ fontSize: '10.5px', color: '#7C665A', fontWeight: 600, letterSpacing: '0.07em' }}>
              DIGITAL NALANDA · SACRED ARCHIVE
            </div>
          </div>
        </DevotionalLink>

        {/* Desktop Nav */}
        <nav className="dev-desktop-nav" style={{ alignItems: 'center', gap: '4px' }}>
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setLibraryOpen(true)}
            onMouseLeave={() => setLibraryOpen(false)}
          >
            <DevotionalLink
              href="/scriptures"
              style={{
                textDecoration: 'none',
                fontSize: '13.5px',
                fontWeight: isActive('/scriptures') ? 600 : 500,
                color: isActive('/scriptures') ? '#B84A14' : '#4F3A30',
                background: isActive('/scriptures') ? '#FDF0E6' : 'transparent',
                padding: '8px 11px',
                borderRadius: '8px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                whiteSpace: 'nowrap',
              }}
            >
              <Library size={14} /> Library <ChevronDown size={13} />
            </DevotionalLink>
            {libraryOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  paddingTop: '6px',
                  zIndex: 120,
                }}
              >
                <div
                  style={{
                    background: '#FFFDF9',
                    border: '1px solid #E8DEC9',
                    borderRadius: '14px',
                    boxShadow: '0 18px 36px rgba(36, 20, 14, 0.14)',
                    padding: '10px',
                    minWidth: '240px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '3px',
                  }}
                >
                  {[
                    { label: 'All Scriptures Catalog', sub: 'Digital Nalanda Index', href: '/scriptures' },
                    { label: 'Shrimad Bhagavad Gita', sub: '18 Chapters · Flagship Live', href: '/bhagavad-gita' },
                    { label: 'Valmiki Ramayana', sub: '7 Kandas · Adi Kavya', href: '/ramayana' },
                    { label: 'Mahabharata', sub: '18 Parvas · Yaksha Prashna', href: '/mahabharata-sample' },
                    { label: 'Shiva & 18 Mahapuranas', sub: 'Samhitas & Skandhas', href: '/puranas' },
                    { label: 'Four Vedas & Upanishads', sub: 'Shruti & Vedanta', href: '/vedas' },
                  ].map((item) => (
                    <DevotionalLink
                      key={item.href}
                      href={item.href}
                      onClick={() => setLibraryOpen(false)}
                      style={{
                        textDecoration: 'none',
                        padding: '9px 11px',
                        borderRadius: '9px',
                        display: 'block',
                        color: '#24140E',
                      }}
                      className="dev-dropdown-item"
                    >
                      <div style={{ fontSize: '13.5px', fontWeight: 600 }}>{item.label}</div>
                      <div style={{ fontSize: '11.5px', color: '#7C665A' }}>{item.sub}</div>
                    </DevotionalLink>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <DevotionalLink
                key={item.href}
                href={item.href}
                style={{
                  textDecoration: 'none',
                  fontSize: '13.5px',
                  fontWeight: active ? 600 : 500,
                  color: active ? '#B84A14' : '#4F3A30',
                  background: active ? '#FDF0E6' : 'transparent',
                  border: active ? '1px solid #F3D1B8' : '1px solid transparent',
                  padding: '8px 11px',
                  borderRadius: '8px',
                  transition: 'all 0.18s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {item.label}
              </DevotionalLink>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="dev-desktop-nav" style={{ alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <DevotionalLink
            href="/bhagavad-gita/chapter-2/sloka-47"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              background: '#24120B',
              color: '#FDF8EE',
              padding: '9px 15px',
              borderRadius: '9px',
              fontSize: '13px',
              fontWeight: 600,
              textDecoration: 'none',
              boxShadow: '0 4px 12px rgba(36, 18, 11, 0.14)',
              whiteSpace: 'nowrap',
            }}
          >
            <BookOpen size={15} />
            Read Sloka 2.47
          </DevotionalLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="dev-mobile-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle devotional menu"
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            border: '1px solid #E8DEC9',
            background: '#FFFFFF',
            color: '#24140E',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{
            background: '#FFFDF9',
            borderTop: '1px solid #E8DEC9',
            padding: '16px 20px 24px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <DevotionalLink
              href="/scriptures"
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: 'none',
                padding: '12px 14px',
                borderRadius: '10px',
                fontSize: '15px',
                fontWeight: 600,
                color: '#B84A14',
                background: '#FDF0E6',
              }}
            >
              Digital Nalanda Catalog (All Scriptures)
            </DevotionalLink>
            {navItems.map((item) => (
              <DevotionalLink
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  textDecoration: 'none',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  fontSize: '15px',
                  fontWeight: isActive(item.href) ? 600 : 500,
                  color: isActive(item.href) ? '#B84A14' : '#24140E',
                  background: isActive(item.href) ? '#FDF0E6' : 'transparent',
                }}
              >
                {item.label}
              </DevotionalLink>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .dev-desktop-nav { display: flex; }
        .dev-mobile-btn { display: none; }
        .dev-dropdown-item:hover { background: #FDF0E6; color: #B84A14 !important; }
        @media (max-width: 1060px) {
          .dev-desktop-nav { display: none !important; }
          .dev-mobile-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
