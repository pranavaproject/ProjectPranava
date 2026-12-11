"use client";

import Link from "next/link";
import { useState } from "react";

interface AwakenConcept {
  sanskrit: string;
  title: string;
  summary: string;
  deepNote: string;
  linkLabel: string;
  href: string;
}

const CONCEPTS: AwakenConcept[] = [
  {
    sanskrit: "धर्म",
    title: "Dharma",
    summary: "The order of truth, duty and compassion.",
    deepNote:
      "The Gita opens on dharma-kshetra—reminding us that every moral crossroads tests whether we choose what is right over what is merely convenient or 'mine'.",
    linkLabel: "Read Bhagavad Gita 1.1",
    href: "/bhagavad-gita/chapter-1/sloka-1",
  },
  {
    sanskrit: "निष्कामकर्म",
    title: "Nishkama Karma",
    summary: "Wholehearted action without clinging to reward.",
    deepNote:
      "When effort is offered sincerely without obsessing over applause or outcomes, anxiety falls away and craft deepens into meditation.",
    linkLabel: "Read Bhagavad Gita 2.47",
    href: "/bhagavad-gita/chapter-2/sloka-47",
  },
  {
    sanskrit: "आत्मन्",
    title: "Atman",
    summary: "The unchanging, conscious Self.",
    deepNote:
      "Across the Upanishads and Chapter 2 of the Gita, 'Tat Tvam Asi' points to the steady awareness witnessing every passing emotion and role.",
    linkLabel: "Explore Chapter 2 · Sankhya Yoga",
    href: "/bhagavad-gita/chapter-2",
  },
  {
    sanskrit: "भक्ति",
    title: "Bhakti",
    summary: "Loving devotion and remembrance.",
    deepNote:
      "From Ganesha at the threshold to Meenakshi of Madurai and Tara of Tarapith, bhakti turns ordinary love, song, and patience into worship.",
    linkLabel: "Explore Sacred Stories",
    href: "/blog",
  },
  {
    sanskrit: "गुणत्रय",
    title: "The three gunas",
    summary: "Clarity, restlessness and inertia.",
    deepNote:
      "Noticing when the mind is stirred by ambition (rajas) or heaviness (tamas) lets us return gently toward lucidity and balance (sattva).",
    linkLabel: "Explore 18 Chapters of the Gita",
    href: "/bhagavad-gita",
  },
  {
    sanskrit: "शरणागति",
    title: "Sharanagati",
    summary: "Trust and surrender while still making the effort.",
    deepNote:
      "Like Gajendra lifting a lotus or pilgrims walking to Sabarimala saying 'Saranam', surrender joins honest action with deep trust.",
    linkLabel: "Read Lord Vishnu & Gajendra",
    href: "/blog/who-is-lord-vishnu-meaning-of-his-form",
  },
];

export default function AwakenInteractive() {
  const [selected, setSelected] = useState<number>(1);
  const current = CONCEPTS[selected];

  return (
    <section
      aria-labelledby="awaken-heading"
      style={{
        background: "var(--indigo)",
        color: "var(--bg-cream)",
        padding: "80px 24px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2
            id="awaken-heading"
            className="font-heading"
            style={{ margin: 0, fontSize: "40px", lineHeight: 1.3 }}
          >
            Awaken
          </h2>
          <p style={{ margin: "4px 0 0", color: "var(--gold-light)" }}>
            Select any timeless idea to read its insight and connected text.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            textAlign: "center",
          }}
        >
          {CONCEPTS.map((idea, idx) => {
            const active = idx === selected;
            return (
              <button
                key={idea.title}
                type="button"
                onClick={() => setSelected(idx)}
                aria-pressed={active}
                className="interactive-pill"
                style={{
                  padding: "24px 20px",
                  borderRadius: "18px",
                  border: `1px solid ${active ? "var(--gold-light)" : "rgba(217, 207, 174, 0.22)"}`,
                  background: active
                    ? "rgba(255, 253, 248, 0.1)"
                    : "rgba(255, 253, 248, 0.03)",
                  color: "var(--bg-cream)",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textAlign: "center",
                }}
              >
                <div
                  lang="sa"
                  className="font-sanskrit"
                  style={{ fontSize: "32px", color: "var(--gold-light)" }}
                >
                  {idea.sanskrit}
                </div>
                <h3
                  className="font-heading"
                  style={{ margin: "4px 0", fontSize: "23px" }}
                >
                  {idea.title}
                </h3>
                <p style={{ margin: 0, fontSize: "15px", opacity: 0.9 }}>
                  {idea.summary}
                </p>
              </button>
            );
          })}
        </div>

        <div
          role="region"
          aria-live="polite"
          style={{
            background: "rgba(255, 253, 248, 0.08)",
            border: "1px solid rgba(217, 207, 174, 0.35)",
            borderRadius: "20px",
            padding: "24px 28px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "18px",
          }}
        >
          <div style={{ flex: "1 1 420px" }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 700,
                color: "var(--gold-light)",
                marginBottom: "4px",
              }}
            >
              {current.sanskrit} · {current.title}
            </div>
            <p style={{ margin: 0, fontSize: "16px", lineHeight: 1.65 }}>
              {current.deepNote}
            </p>
          </div>

          <Link
            href={current.href}
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "46px",
              padding: "0 22px",
              borderRadius: "999px",
              background: "var(--bg-cream)",
              color: "var(--indigo)",
              fontSize: "14px",
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            {current.linkLabel} →
          </Link>
        </div>
      </div>
    </section>
  );
}
