"use client";

import Link from "next/link";
import { useState } from "react";
import { GITA_CHAPTERS, GITA_PATHS } from "@/data/gita";

export default function GitaPathExplorer() {
  const [selectedPath, setSelectedPath] = useState(0);

  const visibleChapters = GITA_CHAPTERS.slice(
    selectedPath * 6,
    selectedPath * 6 + 6
  );

  return (
    <section
      aria-labelledby="path-heading"
      style={{
        maxWidth: "920px",
        margin: "0 auto",
        padding: "0 24px 64px",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h2
          id="path-heading"
          className="font-heading"
          style={{
            margin: 0,
            fontSize: "34px",
            lineHeight: 1.3,
            color: "var(--indigo)",
          }}
        >
          Three paths, six chapters each
        </h2>
        <p style={{ margin: "6px 0 0", color: "var(--ink-muted)" }}>
          Select a yoga path to inspect its chapters and open available verse
          studies.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "12px",
        }}
      >
        {GITA_PATHS.map((p) => {
          const active = p.id === selectedPath;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPath(p.id)}
              aria-pressed={active}
              className="interactive-pill"
              style={{
                minHeight: "120px",
                padding: "18px",
                borderRadius: "16px",
                border: `1px solid ${active ? "var(--indigo)" : "var(--line-soft)"}`,
                background: active ? "var(--indigo)" : "var(--bg-card)",
                color: active ? "var(--bg-cream)" : "var(--indigo)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "4px",
                cursor: "pointer",
                fontFamily: "inherit",
                textAlign: "center",
              }}
            >
              <span style={{ fontSize: "13px", fontWeight: 700 }}>{p.range}</span>
              <span
                className="font-heading"
                style={{ fontSize: "26px", lineHeight: 1.3 }}
              >
                {p.name}
              </span>
              <span style={{ fontSize: "14px", lineHeight: 1.4 }}>{p.theme}</span>
            </button>
          );
        })}
      </div>

      <div
        style={{
          background: "var(--bg-card)",
          border: "1px solid var(--line-card)",
          borderRadius: "20px",
          padding: "4px 28px",
        }}
      >
        {visibleChapters.map((ch, idx) => {
          const barWidth = `${Math.round((ch.slokaCount / 78) * 100)}%`;
          const isLast = idx === visibleChapters.length - 1;
          const rowStyle: React.CSSProperties = {
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "10px 24px",
            padding: "22px 0",
            borderBottom: isLast ? "none" : "1px solid var(--line-row)",
          };

          const inner = (
            <>
              <span
                className="font-heading"
                style={{
                  flex: "0 0 52px",
                  height: "52px",
                  borderRadius: "50%",
                  border: "1px solid var(--gold-border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "22px",
                  color: "var(--indigo)",
                }}
              >
                {ch.number}
              </span>
              <span
                style={{
                  flex: "1 1 280px",
                  minWidth: 0,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <span
                  className="font-heading"
                  style={{
                    fontSize: "23px",
                    lineHeight: 1.35,
                    color: "var(--indigo)",
                  }}
                >
                  {ch.name}
                </span>
                <span style={{ fontSize: "15px", color: "var(--ink-muted)" }}>
                  {ch.subtitle}
                </span>
              </span>
              <span
                lang="sa"
                className="font-sanskrit"
                style={{
                  flex: "0 1 240px",
                  fontSize: "20px",
                  color: "var(--gold-text)",
                }}
              >
                {ch.sanskrit}
              </span>
              <span
                style={{
                  flex: "0 0 120px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: 700,
                  color: ch.isPublished ? "var(--indigo)" : "var(--ink-muted)",
                }}
              >
                <span>
                  {ch.slokaCount} slokas
                  {ch.isPublished ? " · Read →" : ""}
                </span>
                <span
                  aria-hidden="true"
                  style={{
                    display: "block",
                    height: "4px",
                    width: barWidth,
                    borderRadius: "2px",
                    background: ch.isPublished
                      ? "var(--indigo)"
                      : "var(--gold-border)",
                  }}
                />
              </span>
            </>
          );

          if (ch.isPublished) {
            return (
              <Link key={ch.number} href={ch.href} style={rowStyle}>
                {inner}
              </Link>
            );
          }

          return (
            <div key={ch.number} style={rowStyle}>
              {inner}
            </div>
          );
        })}
      </div>
    </section>
  );
}
