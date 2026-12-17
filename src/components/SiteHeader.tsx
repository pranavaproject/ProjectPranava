"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { useState } from "react";
import { useOmAudio } from "@/components/OmAudioContext";

const NAV_ITEMS = [
  { label: "Gita", href: "/bhagavad-gita", matchPrefix: "/bhagavad-gita" },
  { label: "Chapter 1", href: "/bhagavad-gita/chapter-1", matchExact: true },
  {
    label: "Sloka 2.47",
    href: "/bhagavad-gita/chapter-2/sloka-47",
    matchExact: true,
  },
  { label: "Stories", href: "/blog", matchPrefix: "/blog" },
  { label: "About", href: "/about", matchPrefix: "/about" },
  { label: "Contact", href: "/contact", matchPrefix: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { isPlaying, audioMode, toggleOm } = useOmAudio();

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.matchExact) return pathname === item.href;
    if (item.href === "/bhagavad-gita") {
      return (
        pathname === "/bhagavad-gita" ||
        (pathname.startsWith("/bhagavad-gita") &&
          pathname !== "/bhagavad-gita/chapter-1" &&
          pathname !== "/bhagavad-gita/chapter-2/sloka-47")
      );
    }
    return item.matchPrefix ? pathname.startsWith(item.matchPrefix) : false;
  };

  return (
    <header
      style={{
        width: "100%",
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "18px 24px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            minHeight: "44px",
          }}
          aria-label="ProjectPranava home"
        >
          <Image
            src="/images/brand/pranava-damaru-center.png"
            alt=""
            width={28}
            height={44}
            priority
            style={{ width: "26px", height: "auto" }}
          />
          <span
            className="font-heading"
            style={{ fontSize: "26px", color: "var(--indigo)" }}
          >
            project<b>pranava</b>
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <nav aria-label="Primary" className="site-nav-desktop">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    padding: "8px 0",
                    borderBottom: active
                      ? "2px solid var(--gold-stroke)"
                      : "2px solid transparent",
                    color: active ? "var(--indigo)" : undefined,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleOm}
            aria-pressed={isPlaying}
            aria-label={
              audioMode === "sloka"
                ? isPlaying
                  ? "Pause Sloka music"
                  : "Play Sloka music"
                : isPlaying
                  ? "Pause Aum chant"
                  : "Play Aum chant"
            }
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              height: "38px",
              padding: "0 14px",
              borderRadius: "999px",
              border: `1px solid ${isPlaying ? "var(--indigo)" : "var(--gold-border)"}`,
              background: isPlaying ? "var(--indigo)" : "var(--bg-card)",
              color: isPlaying ? "var(--bg-cream)" : "var(--indigo)",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{audioMode === "sloka" ? "Sloka" : "Aum"}</span>
          </button>

          <button
            type="button"
            className="site-nav-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            style={{
              alignItems: "center",
              justifyContent: "center",
              width: "42px",
              height: "42px",
              borderRadius: "10px",
              border: "1px solid var(--line-soft)",
              background: "var(--bg-card)",
              color: "var(--indigo)",
              cursor: "pointer",
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          style={{
            marginTop: "14px",
            padding: "12px 18px",
            borderRadius: "16px",
            border: "1px solid var(--line-card)",
            background: "var(--bg-card)",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "10px 6px",
                  fontSize: "16px",
                  fontWeight: 600,
                  borderBottom: "1px solid var(--line-row)",
                  color: active ? "var(--gold-text)" : "var(--indigo)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
