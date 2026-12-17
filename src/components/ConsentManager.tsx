"use client";

import Link from "next/link";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

export const CONSENT_STORAGE_KEY = "pranava_cookie_consent_v1";
export const OPEN_CONSENT_EVENT = "pranava-open-consent";
const CONSENT_CHANGED_EVENT = "pranava-consent-changed";

interface ConsentState {
  analytics: boolean;
  advertising: boolean;
  updatedAt: string;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function pushConsentUpdate(analytics: boolean, advertising: boolean) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  const gtagFn =
    typeof window.gtag === "function"
      ? window.gtag
      : (...args: unknown[]) => {
          window.dataLayer?.push(args);
        };

  gtagFn("consent", "update", {
    ad_storage: advertising ? "granted" : "denied",
    ad_user_data: advertising ? "granted" : "denied",
    ad_personalization: advertising ? "granted" : "denied",
    analytics_storage: analytics ? "granted" : "denied",
  });
}

export function triggerOpenConsentManager() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
  }
}

function subscribeConsentStorage(cb: () => void) {
  window.addEventListener(CONSENT_CHANGED_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getConsentSnapshot(): string {
  try {
    return localStorage.getItem(CONSENT_STORAGE_KEY) || "__unset__";
  } catch {
    return "__unset__";
  }
}

function parseConsent(raw: string): {
  needsPrompt: boolean;
  analytics: boolean;
  advertising: boolean;
} {
  if (raw === "__ssr__") {
    return { needsPrompt: false, analytics: true, advertising: true };
  }
  if (raw === "__unset__") {
    return { needsPrompt: true, analytics: true, advertising: true };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    return {
      needsPrompt: false,
      analytics: Boolean(parsed.analytics),
      advertising: Boolean(parsed.advertising),
    };
  } catch {
    return { needsPrompt: true, analytics: true, advertising: true };
  }
}

export default function ConsentManager() {
  const rawConsent = useSyncExternalStore(
    subscribeConsentStorage,
    getConsentSnapshot,
    () => "__ssr__"
  );
  const stored = parseConsent(rawConsent);

  const [manualOpen, setManualOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState<boolean | null>(null);
  const [draftAdvertising, setDraftAdvertising] = useState<boolean | null>(null);

  const analytics = draftAnalytics ?? stored.analytics;
  const advertising = draftAdvertising ?? stored.advertising;

  useEffect(() => {
    if (!stored.needsPrompt && rawConsent !== "__ssr__") {
      pushConsentUpdate(stored.analytics, stored.advertising);
    }
  }, [rawConsent, stored.advertising, stored.analytics, stored.needsPrompt]);

  useEffect(() => {
    const handleOpen = () => {
      setDraftAnalytics(null);
      setDraftAdvertising(null);
      setManualOpen(true);
      setCustomizeOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, handleOpen);
  }, []);

  const saveChoice = useCallback((nextAnalytics: boolean, nextAdvertising: boolean) => {
    const payload: ConsentState = {
      analytics: nextAnalytics,
      advertising: nextAdvertising,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
    pushConsentUpdate(nextAnalytics, nextAdvertising);
    setDraftAnalytics(null);
    setDraftAdvertising(null);
    setCustomizeOpen(false);
    setManualOpen(false);
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  }, []);

  const isVisible = rawConsent !== "__ssr__" && (stored.needsPrompt || manualOpen);
  if (!isVisible) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie and privacy preferences"
      style={{
        position: "fixed",
        bottom: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 24px)",
        maxWidth: "820px",
        zIndex: 55,
        background: "var(--bg-card)",
        border: "1px solid var(--gold-border)",
        borderRadius: "18px",
        padding: "18px 22px",
        boxShadow: "0 16px 40px rgba(30, 36, 61, 0.16)",
        display: "flex",
        flexDirection: "column",
        gap: "14px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <div style={{ flex: "1 1 380px", fontSize: "14px", lineHeight: 1.55 }}>
          <strong style={{ color: "var(--indigo)" }}>
            Your privacy &amp; cookies
          </strong>{" "}
          — We use essential cookies for core delivery, and optional cookies for
          Google Analytics and Google AdSense advertising. Read our{" "}
          <Link href="/privacy" style={{ textDecoration: "underline" }}>
            Privacy &amp; Cookie Policy
          </Link>
          .
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <button
            type="button"
            onClick={() => setCustomizeOpen((prev) => !prev)}
            className="interactive-pill"
            style={{
              minHeight: "38px",
              padding: "0 14px",
              borderRadius: "999px",
              border: "1px solid var(--line-soft)",
              background: "transparent",
              color: "var(--indigo)",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {customizeOpen ? "Hide options" : "Preferences"}
          </button>
          <button
            type="button"
            onClick={() => saveChoice(false, false)}
            className="interactive-pill"
            style={{
              minHeight: "38px",
              padding: "0 14px",
              borderRadius: "999px",
              border: "1px solid var(--gold-border)",
              background: "var(--bg-cream)",
              color: "var(--indigo)",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => saveChoice(true, true)}
            className="interactive-pill"
            style={{
              minHeight: "38px",
              padding: "0 16px",
              borderRadius: "999px",
              border: "1px solid var(--indigo)",
              background: "var(--indigo)",
              color: "var(--bg-cream)",
              fontFamily: "inherit",
              fontSize: "13px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Accept all
          </button>
        </div>
      </div>

      {customizeOpen && (
        <div
          style={{
            borderTop: "1px solid var(--line-row)",
            paddingTop: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            fontSize: "13px",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <span>
              <strong style={{ color: "var(--indigo)" }}>Essential</strong> —
              Required for routing, security, and local device preferences.
            </span>
            <span style={{ fontWeight: 700, color: "var(--gold-text)" }}>
              Always active
            </span>
          </div>

          <label
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
          >
            <span>
              <strong style={{ color: "var(--indigo)" }}>
                Analytics (Google Analytics)
              </strong>{" "}
              — Helps us measure readership and improve clarity.
            </span>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setDraftAnalytics(e.target.checked)}
              style={{ width: "18px", height: "18px", accentColor: "var(--indigo)" }}
            />
          </label>

          <label
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
            }}
          >
            <span>
              <strong style={{ color: "var(--indigo)" }}>
                Advertising (Google AdSense)
              </strong>{" "}
              — Enables Google and partners to serve and measure ads.
            </span>
            <input
              type="checkbox"
              checked={advertising}
              onChange={(e) => setDraftAdvertising(e.target.checked)}
              style={{ width: "18px", height: "18px", accentColor: "var(--indigo)" }}
            />
          </label>

          <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "4px" }}>
            <button
              type="button"
              onClick={() => saveChoice(analytics, advertising)}
              className="interactive-pill"
              style={{
                minHeight: "36px",
                padding: "0 16px",
                borderRadius: "999px",
                border: "1px solid var(--indigo)",
                background: "var(--indigo)",
                color: "var(--bg-cream)",
                fontFamily: "inherit",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Save preferences
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
