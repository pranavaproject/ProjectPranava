import Link from "next/link";
import React from "react";

interface LegalShellProps {
  title: string;
  subtitle?: string;
  effectiveDate?: string;
  children: React.ReactNode;
}

export default function LegalShell({
  title,
  subtitle,
  effectiveDate,
  children,
}: LegalShellProps) {
  return (
    <article
      style={{
        maxWidth: "780px",
        margin: "0 auto",
        padding: "40px 24px 88px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
      }}
    >
      <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
        <Link href="/">Home</Link> &nbsp;/&nbsp; {title}
      </div>

      <header
        style={{
          borderBottom: "1px solid var(--line-soft)",
          paddingBottom: "22px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <h1
          className="font-heading"
          style={{
            margin: 0,
            fontSize: "clamp(32px, 4.5vw, 46px)",
            lineHeight: 1.2,
            color: "var(--indigo)",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{ margin: 0, fontSize: "19px", color: "var(--ink-body)" }}>
            {subtitle}
          </p>
        )}
        {effectiveDate && (
          <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            Effective date: {effectiveDate}
          </div>
        )}
      </header>

      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        {children}
      </div>
    </article>
  );
}
