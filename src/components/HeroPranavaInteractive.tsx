"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";
import { useOmAudio } from "@/components/OmAudioContext";
import { SoundWaveLeft, SoundWaveRight } from "@/components/SoundWaves";
import type { BlogPost } from "@/data/blogs";
import type { SlokaEntry } from "@/data/slokas";

interface SearchableItem {
  type: "Verse" | "Story";
  badge: string;
  title: string;
  subtitle: string;
  href: string;
  searchBlob: string;
}

interface HeroPranavaInteractiveProps {
  slokas: SlokaEntry[];
  blogs: BlogPost[];
}

const STARTER_CHIPS = [
  { label: "Gita 2.47 · Action", query: "2.47" },
  { label: "Anger & Steadiness", query: "anger" },
  { label: "Kurukshetra 1.1", query: "1.1" },
  { label: "Lord Ganesha", query: "ganesha" },
  { label: "Goddess Lakshmi", query: "lakshmi" },
];

export default function HeroPranavaInteractive({
  slokas,
  blogs,
}: HeroPranavaInteractiveProps) {
  const router = useRouter();
  const { isPlaying, toggleOm } = useOmAudio();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [hoveredEmblem, setHoveredEmblem] = useState(false);

  const index = useMemo<SearchableItem[]>(() => {
    const verseItems: SearchableItem[] = slokas.map((s) => ({
      type: "Verse",
      badge: `Bhagavad Gita ${s.chapter}.${s.slokaNumber}`,
      title: s.heading,
      subtitle: s.translation,
      href: s.urlPath,
      searchBlob: [
        s.id,
        `${s.chapter}.${s.slokaNumber}`,
        s.heading,
        s.translation,
        s.meaningLead,
        s.meaningParagraphs.join(" "),
        s.inYourDay.map((d) => `${d.tag} ${d.title} ${d.text}`).join(" "),
        s.echoes.map((e) => `${e.source} ${e.meaning}`).join(" "),
        s.keywords.join(" "),
        s.sceneContext,
      ]
        .join(" ")
        .toLowerCase(),
    }));

    const blogItems: SearchableItem[] = blogs.map((b) => ({
      type: "Story",
      badge: b.category,
      title: b.title,
      subtitle: b.excerpt,
      href: b.urlPath,
      searchBlob: [b.title, b.category, b.excerpt, b.content, b.keywords.join(" ")]
        .join(" ")
        .toLowerCase(),
    }));

    return [...verseItems, ...blogItems];
  }, [slokas, blogs]);

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    const tokens = trimmed.split(/\s+/).filter(Boolean);
    return index
      .filter((item) => tokens.every((t) => item.searchBlob.includes(t)))
      .slice(0, 6);
  }, [index, trimmed]);

  const stageActive = isPlaying || focused || hoveredEmblem || trimmed.length > 0;

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (matches[0]) {
      router.push(matches[0].href);
    }
  };

  return (
    <section
      style={{
        maxWidth: "1120px",
        margin: "0 auto",
        padding: "36px 24px 80px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        gap: "24px",
      }}
    >
      {/* Animated Om-Damaru Stage */}
      <div
        className={`pranava-stage ${stageActive ? "active" : ""}`}
        onMouseEnter={() => setHoveredEmblem(true)}
        onMouseLeave={() => setHoveredEmblem(false)}
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          padding: "16px 0",
        }}
      >
        <SoundWaveLeft height={180} />

        <button
          type="button"
          onClick={toggleOm}
          aria-pressed={isPlaying}
          aria-label={
            isPlaying
              ? "Pause Aum chant"
              : "Play Aum chant"
          }
          title={isPlaying ? "Pause Aum chant" : "Tap to listen to Aum (136.1 Hz)"}
          style={{
            position: "relative",
            width: "152px",
            height: "152px",
            borderRadius: "50%",
            border: "none",
            background: "transparent",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            padding: 0,
          }}
        >
          <span className="pranava-glow" aria-hidden="true" />
          <span className="pranava-ring" aria-hidden="true" />
          <span className="pranava-ring r2" aria-hidden="true" />
          <span className="pranava-ring r3" aria-hidden="true" />
          <Image
            src="/images/brand/pranava-damaru-center.png"
            alt="Om over a damaru drum"
            width={96}
            height={156}
            priority
            className="pranava-emblem-core"
            style={{ width: "86px", height: "auto" }}
          />
        </button>

        <SoundWaveRight height={180} />
      </div>

      {/* Sound Pill */}
      <button
        type="button"
        onClick={toggleOm}
        aria-pressed={isPlaying}
        className="interactive-pill"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          minHeight: "38px",
          padding: "0 16px",
          borderRadius: "999px",
          border: `1px solid ${isPlaying ? "var(--indigo)" : "var(--line-soft)"}`,
          background: isPlaying ? "var(--indigo)" : "var(--bg-card)",
          color: isPlaying ? "var(--bg-cream)" : "var(--gold-text)",
          fontFamily: "inherit",
          fontSize: "13px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>
          {isPlaying
            ? "Aum Chant Active · Tap to Pause"
            : "Tap Emblem or Here to Listen to Aum"}
        </span>
      </button>

      <h1
        className="font-heading"
        style={{
          margin: 0,
          fontSize: "clamp(38px, 6vw, 66px)",
          lineHeight: 1.18,
          color: "var(--indigo)",
        }}
      >
        Listen. Inquire. Awaken.
      </h1>

      <p style={{ margin: 0, maxWidth: "640px", fontSize: "20px" }}>
        The Bhagavad Gita and sacred stories of Bharat, explained clearly—one
        verse and one reflection at a time.
      </p>

      {/* Interactive Library Inquiry Box */}
      <div
        style={{
          width: "100%",
          maxWidth: "660px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "14px",
          marginTop: "6px",
        }}
      >
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          aria-label="Search verses and sacred stories"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            width: "100%",
            padding: "8px 10px 8px 20px",
            background: "var(--bg-card)",
            border: `1px solid ${focused ? "var(--gold-stroke)" : "var(--line-soft)"}`,
            borderRadius: "999px",
            boxShadow: focused
              ? "0 10px 34px rgba(138, 122, 79, 0.2)"
              : "0 8px 28px rgba(43, 51, 82, 0.07)",
            transition: "border-color 0.2s ease, box-shadow 0.2s ease",
          }}
        >
          <Search
            size={18}
            aria-hidden="true"
            style={{ color: "var(--gold-text)", flexShrink: 0 }}
          />
          <label
            htmlFor="hero-library-search"
            style={{
              position: "absolute",
              width: "1px",
              height: "1px",
              overflow: "hidden",
              clip: "rect(0 0 0 0)",
            }}
          >
            Search Bhagavad Gita verses and sacred stories
          </label>
          <input
            id="hero-library-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search a verse, emotion, or deity (e.g. 2.47, anger, Ganesha)..."
            autoComplete="off"
            style={{
              flex: 1,
              minWidth: 0,
              border: 0,
              background: "transparent",
              fontFamily: "inherit",
              fontSize: "16px",
              color: "var(--indigo)",
              height: "42px",
              outline: "none",
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: 0,
                background: "var(--bg-sand)",
                color: "var(--indigo)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <X size={16} />
            </button>
          )}
          <button
            type="submit"
            aria-label={matches[0] ? `Open ${matches[0].title}` : "Search library"}
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: 0,
              background: "var(--indigo)",
              color: "var(--bg-cream)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              flexShrink: 0,
            }}
          >
            <ArrowUpRight size={18} />
          </button>
        </form>

        {/* Starter Discovery Chips */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "8px",
          }}
        >
          {STARTER_CHIPS.map((chip) => {
            const active =
              trimmed === chip.query.toLowerCase();
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => setQuery(active ? "" : chip.query)}
                className="interactive-pill"
                aria-pressed={active}
                style={{
                  minHeight: "36px",
                  padding: "0 14px",
                  borderRadius: "999px",
                  border: `1px solid ${active ? "var(--indigo)" : "var(--line-soft)"}`,
                  background: active ? "var(--indigo)" : "transparent",
                  color: active ? "var(--bg-cream)" : "var(--indigo)",
                  fontFamily: "inherit",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        {/* Live Search Results Panel */}
        {trimmed.length > 0 && (
          <div
            role="region"
            aria-label="Matching verses and stories"
            style={{
              width: "100%",
              textAlign: "left",
              background: "var(--bg-card)",
              border: "1px solid var(--gold-border)",
              borderRadius: "20px",
              padding: "16px 20px",
              boxShadow: "0 14px 36px rgba(43, 51, 82, 0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--gold-text)",
              }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <Sparkles size={14} />
                {matches.length > 0
                  ? `${matches.length} match${matches.length === 1 ? "" : "es"} found`
                  : "No matching verse or story found"}
              </span>
              <button
                type="button"
                onClick={() => setQuery("")}
                style={{
                  border: 0,
                  background: "transparent",
                  color: "var(--ink-muted)",
                  fontFamily: "inherit",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>

            {matches.length > 0 ? (
              matches.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  className="interactive-card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "3px",
                    padding: "12px 14px",
                    borderRadius: "12px",
                    border: "1px solid var(--line-row)",
                    background: "var(--bg-cream)",
                  }}
                >
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: "var(--gold-text)",
                    }}
                  >
                    {m.type} · {m.badge}
                  </span>
                  <span
                    className="font-heading"
                    style={{ fontSize: "20px", color: "var(--indigo)" }}
                  >
                    {m.title}
                  </span>
                  <span
                    style={{
                      fontSize: "14px",
                      color: "var(--ink-body)",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {m.subtitle}
                  </span>
                </Link>
              ))
            ) : (
              <p style={{ margin: 0, fontSize: "15px", color: "var(--ink-muted)" }}>
                Try searching for{" "}
                <button
                  type="button"
                  onClick={() => setQuery("2.47")}
                  style={{
                    border: 0,
                    background: "transparent",
                    padding: 0,
                    fontWeight: 700,
                    textDecoration: "underline",
                    color: "var(--indigo)",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  2.47
                </button>
                ,{" "}
                <button
                  type="button"
                  onClick={() => setQuery("dharma")}
                  style={{
                    border: 0,
                    background: "transparent",
                    padding: 0,
                    fontWeight: 700,
                    textDecoration: "underline",
                    color: "var(--indigo)",
                    cursor: "pointer",
                    fontFamily: "inherit",
                  }}
                >
                  dharma
                </button>
                , or browse{" "}
                <Link href="/bhagavad-gita" style={{ textDecoration: "underline" }}>
                  Bhagavad Gita
                </Link>{" "}
                and{" "}
                <Link href="/blog" style={{ textDecoration: "underline" }}>
                  Sacred Stories
                </Link>
                .
              </p>
            )}
          </div>
        )}
      </div>

      {/* Primary CTAs */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
          fontSize: "15px",
          fontWeight: 700,
        }}
      >
        <Link
          href="/bhagavad-gita"
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "50px",
            padding: "0 30px",
            borderRadius: "999px",
            background: "var(--indigo)",
            color: "var(--bg-cream)",
          }}
        >
          Begin with the Gita
        </Link>
        <Link
          href="/bhagavad-gita/chapter-2/sloka-47"
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "50px",
            padding: "0 30px",
            borderRadius: "999px",
            border: "1px solid var(--gold-border)",
            background: "var(--bg-card)",
            color: "var(--indigo)",
          }}
        >
          Read Gita 2.47
        </Link>
        <Link
          href="/blog"
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "50px",
            padding: "0 30px",
            borderRadius: "999px",
            border: "1px solid var(--gold-border)",
            background: "var(--bg-card)",
            color: "var(--indigo)",
          }}
        >
          Sacred Stories
        </Link>
      </div>
    </section>
  );
}
