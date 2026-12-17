"use client";

import React from "react";
import { triggerOpenConsentManager } from "@/components/ConsentManager";

interface CookieSettingsButtonProps {
  label?: string;
  variant?: "link" | "pill";
}

export default function CookieSettingsButton({
  label = "Cookie Settings",
  variant = "link",
}: CookieSettingsButtonProps) {
  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={triggerOpenConsentManager}
        className="interactive-pill"
        style={{
          display: "inline-flex",
          alignItems: "center",
          minHeight: "42px",
          padding: "0 20px",
          borderRadius: "999px",
          border: "1px solid var(--gold-border)",
          background: "var(--bg-card)",
          color: "var(--indigo)",
          fontFamily: "inherit",
          fontSize: "14px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {label}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={triggerOpenConsentManager}
      style={{
        padding: "4px 0",
        border: 0,
        background: "transparent",
        color: "var(--ink-muted)",
        fontFamily: "inherit",
        fontSize: "13px",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
}
