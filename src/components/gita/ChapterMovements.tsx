"use client";

import Link from "next/link";
import { useState } from "react";
import { CHAPTER_1_MOVEMENTS } from "@/data/gita";

interface ChapterMovementsProps {
  publishedSlokas: number[];
}

export default function ChapterMovements({
  publishedSlokas,
}: ChapterMovementsProps) {
  const [selectedPart, setSelectedPart] = useState(0);
  const current = CHAPTER_1_MOVEMENTS[selectedPart];

  const matchingPublished = publishedSlokas.filter(
    (n) => n >= current.from && n <= current.to
  );

  return (
    <section
      aria-labelledby="arc-heading"
      style={{ background: "var(--bg-sand)", padding: "72px 24px" }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <h2
            id="arc-heading"
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            The chapter in four movements
          </h2>
          <p style={{ margin: "8px 0 0", color: "var(--ink-muted)" }}>
            Choose a movement to trace the unfolding narrative at Kurukshetra.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
          }}
        >
          {CHAPTER_1_MOVEMENTS.map((m, idx) => {
            const active = idx === selectedPart;
            return (
              <button
                key={m.name}
                type="button"
                onClick={() => setSelectedPart(idx)}
                aria-pressed={active}
                className="interactive-pill"
                style={{
                  minHeight: "130px",
                  padding: "18px 14px",
                  borderRadius: "16px",
                  border: `1px solid ${active ? "var(--indigo)" : "var(--line-soft)"}`,
                  background: active ? "var(--indigo)" : "var(--bg-card)",
                  color: active ? "var(--bg-cream)" : "var(--indigo)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textAlign: "center",
                }}
              >
                <span style={{ fontSize: "13px", fontWeight: 700 }}>
                  Verses {m.from}–{m.to}
                </span>
                <span
                  className="font-heading"
                  style={{ fontSize: "21px", lineHeight: 1.35 }}
                >
                  {m.name}
                </span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            background: "var(--bg-card)",
            borderRadius: "20px",
            padding: "28px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            border: "1px solid var(--line-card)",
          }}
        >
          <p style={{ margin: 0, fontSize: "19px", color: "var(--indigo)" }}>
            {current.story}
          </p>

          <p
            style={{
              margin: 0,
              fontSize: "16px",
              color: "var(--ink-body)",
              paddingLeft: "14px",
              borderLeft: "2px solid var(--gold-border)",
            }}
          >
            {current.insight}
          </p>

          {matchingPublished.length > 0 && (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "10px",
                paddingTop: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "var(--gold-text)",
                }}
              >
                Verse studies in this movement:
              </span>
              {matchingPublished.map((n) => (
                <Link
                  key={n}
                  href={`/bhagavad-gita/chapter-1/sloka-${n}`}
                  className="interactive-pill"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "42px",
                    padding: "0 18px",
                    background: "var(--indigo)",
                    borderRadius: "999px",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: "var(--bg-cream)",
                  }}
                >
                  Gita 1.{n} →
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
