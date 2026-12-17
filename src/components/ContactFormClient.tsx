"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

const TOPICS = [
  "General question or feedback",
  "Correction to a verse or story",
  "Privacy or data request",
  "Copyright inquiry",
];

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [pageUrl, setPageUrl] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState("");

  const formattedBody = [
    `Topic: ${topic}`,
    name.trim() ? `Name: ${name.trim()}` : null,
    pageUrl.trim() ? `Page / Verse Reference: ${pageUrl.trim()}` : null,
    "",
    message.trim(),
  ]
    .filter((x) => x !== null)
    .join("\n");

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[ProjectPranava] ${topic}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopy = async () => {
    if (!message.trim()) {
      setNotice("Please write a brief message first so we know how to help.");
      return;
    }
    setNotice("");
    try {
      await navigator.clipboard.writeText(
        `To: ${SITE_CONFIG.contactEmail}\nSubject: [ProjectPranava] ${topic}\n\n${formattedBody}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setNotice(`Clipboard unavailable. Please email ${SITE_CONFIG.contactEmail} directly.`);
    }
  };

  return (
    <section
      aria-labelledby="compose-heading"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--line-card)",
        borderRadius: "20px",
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <h2
        id="compose-heading"
        className="font-heading"
        style={{ margin: 0, fontSize: "26px", color: "var(--indigo)" }}
      >
        Compose a message
      </h2>
      <p style={{ margin: 0, fontSize: "15px", color: "var(--ink-muted)" }}>
        Fill in the details below to open your email application pre-addressed
        to {SITE_CONFIG.contactEmail}, or copy the formatted message directly.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px",
        }}
      >
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Your name (optional)
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={{
              height: "46px",
              padding: "0 14px",
              border: "1px solid var(--gold-border)",
              borderRadius: "12px",
              background: "var(--bg-cream)",
              color: "var(--indigo)",
              fontFamily: "inherit",
              fontSize: "15px",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "6px",
            fontSize: "14px",
            fontWeight: 600,
          }}
        >
          Topic
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            style={{
              height: "46px",
              padding: "0 12px",
              border: "1px solid var(--gold-border)",
              borderRadius: "12px",
              background: "var(--bg-cream)",
              color: "var(--indigo)",
              fontFamily: "inherit",
              fontSize: "15px",
            }}
          >
            {TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "14px",
          fontWeight: 600,
        }}
      >
        Page link or verse reference (optional)
        <input
          type="text"
          value={pageUrl}
          onChange={(e) => setPageUrl(e.target.value)}
          placeholder="e.g. /bhagavad-gita/chapter-1/sloka-2"
          style={{
            height: "46px",
            padding: "0 14px",
            border: "1px solid var(--gold-border)",
            borderRadius: "12px",
            background: "var(--bg-cream)",
            color: "var(--indigo)",
            fontFamily: "inherit",
            fontSize: "15px",
          }}
        />
      </label>

      <label
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          fontSize: "14px",
          fontWeight: 600,
        }}
      >
        Message
        <textarea
          rows={4}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (notice) setNotice("");
          }}
          placeholder="Share your question, correction, or source reference…"
          style={{
            padding: "12px 14px",
            border: "1px solid var(--gold-border)",
            borderRadius: "12px",
            background: "var(--bg-cream)",
            color: "var(--indigo)",
            fontFamily: "inherit",
            fontSize: "15px",
            resize: "vertical",
          }}
        />
      </label>

      {notice && (
        <p role="alert" style={{ margin: 0, fontSize: "14px", color: "var(--gold-text)", fontWeight: 600 }}>
          {notice}
        </p>
      )}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        <a
          href={mailtoHref}
          onClick={(e) => {
            if (!message.trim()) {
              e.preventDefault();
              setNotice("Please write a brief message before opening your email app.");
            }
          }}
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            minHeight: "46px",
            padding: "0 22px",
            borderRadius: "999px",
            background: "var(--indigo)",
            color: "var(--bg-cream)",
            fontSize: "14px",
            fontWeight: 700,
          }}
        >
          <Mail size={16} />
          <span>Open in email app</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            minHeight: "46px",
            padding: "0 20px",
            borderRadius: "999px",
            border: "1px solid var(--gold-border)",
            background: "var(--bg-cream)",
            color: "var(--indigo)",
            fontFamily: "inherit",
            fontSize: "14px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
          <span>{copied ? "Copied message" : "Copy message"}</span>
        </button>
      </div>
    </section>
  );
}
