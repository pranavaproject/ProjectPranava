"use client";

import { useState } from "react";
import { SoundWaveLeft, SoundWaveRight } from "@/components/SoundWaves";

interface SlokaHeroTranslitProps {
  speaker: string;
  sanskrit: string;
  transliteration: string;
}

export default function SlokaHeroTranslit({
  speaker,
  sanskrit,
  transliteration,
}: SlokaHeroTranslitProps) {
  const [showIast, setShowIast] = useState(true);

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          width: "100%",
        }}
      >
        <SoundWaveLeft height={260} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
            minWidth: 0,
          }}
        >
          <div
            className="font-sanskrit"
            style={{ fontSize: "22px", color: "var(--gold-text)" }}
          >
            {speaker}
          </div>

          <p
            lang="sa"
            className="font-sanskrit"
            style={{
              margin: 0,
              fontSize: "clamp(24px, 3.5vw, 42px)",
              lineHeight: 1.85,
              color: "var(--indigo)",
              whiteSpace: "pre-line",
            }}
          >
            {sanskrit}
          </p>

          {showIast && (
            <p
              className="font-sanskrit"
              style={{
                margin: 0,
                fontStyle: "italic",
                fontSize: "19px",
                lineHeight: 1.8,
                color: "var(--ink-muted)",
                whiteSpace: "pre-line",
              }}
            >
              {transliteration}
            </p>
          )}
        </div>

        <SoundWaveRight height={260} />
      </div>

      <button
        type="button"
        onClick={() => setShowIast((prev) => !prev)}
        aria-pressed={showIast}
        style={{
          minHeight: "44px",
          padding: "0 22px",
          borderRadius: "999px",
          border: "1px solid var(--gold-border)",
          background: "transparent",
          color: "var(--indigo)",
          fontFamily: "inherit",
          fontSize: "14px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {showIast ? "Hide transliteration" : "Show transliteration"}
      </button>
    </>
  );
}
