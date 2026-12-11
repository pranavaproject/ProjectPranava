"use client";

import { useState } from "react";
import type { SlokaPada } from "@/data/slokas";

interface SlokaPadaExplorerProps {
  padas: SlokaPada[];
}

export default function SlokaPadaExplorer({ padas }: SlokaPadaExplorerProps) {
  const [selectedPada, setSelectedPada] = useState(0);
  const [showAll, setShowAll] = useState(false);

  const visiblePadas = showAll ? padas : [padas[selectedPada] ?? padas[0]];

  return (
    <section
      aria-labelledby="four-quarters-heading"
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
            id="four-quarters-heading"
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "34px",
              lineHeight: 1.3,
              color: "var(--indigo)",
            }}
          >
            One verse, four quarters
          </h2>
          <p style={{ margin: "8px 0 0", color: "var(--ink-muted)" }}>
            Choose a quarter to see what each Sanskrit word means, or view all
            four together.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "12px",
          }}
        >
          {padas.map((p, idx) => {
            const active = !showAll && idx === selectedPada;
            return (
              <button
                key={p.num}
                type="button"
                onClick={() => {
                  setShowAll(false);
                  setSelectedPada(idx);
                }}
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
                <span style={{ fontSize: "12px", fontWeight: 700 }}>{p.num}</span>
                <span
                  lang="sa"
                  className="font-sanskrit"
                  style={{ fontSize: "20px", lineHeight: 1.6 }}
                >
                  {p.sanskrit}
                </span>
                <span style={{ fontSize: "14px", lineHeight: 1.4 }}>
                  {p.gist}
                </span>
              </button>
            );
          })}
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-pressed={showAll}
            className="interactive-pill"
            style={{
              minHeight: "38px",
              padding: "0 18px",
              borderRadius: "999px",
              border: `1px solid ${showAll ? "var(--indigo)" : "var(--gold-border)"}`,
              background: showAll ? "var(--indigo)" : "var(--bg-card)",
              color: showAll ? "var(--bg-cream)" : "var(--indigo)",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {showAll ? "Showing all 4 quarters" : "Show all 4 quarters together"}
          </button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {visiblePadas.map((pada) => (
            <div
              key={pada.num}
              style={{
                background: "var(--bg-card)",
                borderRadius: "20px",
                padding: "14px 28px",
              }}
            >
              {showAll && (
                <div
                  style={{
                    padding: "10px 0 6px",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "var(--gold-text)",
                    borderBottom: "1px solid var(--line-row)",
                  }}
                >
                  {pada.num} quarter · {pada.sanskrit}
                </div>
              )}
              {pada.words.map((w, idx) => (
                <div
                  key={`${w.sanskrit}-${idx}`}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "baseline",
                    gap: "4px 24px",
                    padding: "18px 0",
                    borderBottom:
                      idx === pada.words.length - 1
                        ? "none"
                        : "1px solid var(--line-card)",
                  }}
                >
                  <span
                    lang="sa"
                    className="font-sanskrit"
                    style={{
                      flex: "0 0 220px",
                      fontSize: "24px",
                      color: "var(--indigo)",
                    }}
                  >
                    {w.sanskrit}
                  </span>
                  <span
                    className="font-sanskrit"
                    style={{
                      flex: "0 0 220px",
                      fontStyle: "italic",
                      color: "var(--gold-text)",
                    }}
                  >
                    {w.transliteration}
                  </span>
                  <span style={{ flex: "1 1 220px" }}>{w.meaning}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
