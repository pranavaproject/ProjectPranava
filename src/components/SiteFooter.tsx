import Image from "next/image";
import Link from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export default function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--line-soft)",
        padding: "56px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "22px",
        textAlign: "center",
      }}
    >
      <Link href="/" aria-label="ProjectPranava home">
        <Image
          src="/images/brand/pranava-wordmark.png"
          alt="projectpranava. Listen. Inquire. Awaken."
          width={240}
          height={176}
          style={{ width: "220px", height: "auto" }}
        />
      </Link>

      <nav
        aria-label="Footer scripture links"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "6px 24px",
          fontSize: "14px",
          fontWeight: 600,
        }}
      >
        <Link href="/bhagavad-gita" style={{ padding: "6px 0" }}>
          Bhagavad Gita
        </Link>
        <Link href="/bhagavad-gita/chapter-1" style={{ padding: "6px 0" }}>
          Chapter 1
        </Link>
        <Link
          href="/bhagavad-gita/chapter-2/sloka-47"
          style={{ padding: "6px 0" }}
        >
          Gita 2.47
        </Link>
        <Link href="/blog" style={{ padding: "6px 0" }}>
          Sacred Stories
        </Link>
      </nav>

      <nav
        aria-label="Footer legal and trust links"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "4px 20px",
          fontSize: "13px",
          color: "var(--ink-muted)",
        }}
      >
        <Link href="/about" style={{ padding: "4px 0", color: "var(--ink-muted)" }}>
          About
        </Link>
        <Link href="/contact" style={{ padding: "4px 0", color: "var(--ink-muted)" }}>
          Contact
        </Link>
        <Link href="/privacy" style={{ padding: "4px 0", color: "var(--ink-muted)" }}>
          Privacy Policy
        </Link>
        <Link href="/terms" style={{ padding: "4px 0", color: "var(--ink-muted)" }}>
          Terms of Use
        </Link>
        <Link
          href="/disclaimer"
          style={{ padding: "4px 0", color: "var(--ink-muted)" }}
        >
          Disclaimer
        </Link>
        <CookieSettingsButton />
      </nav>

      <div style={{ fontSize: "13px", color: "var(--ink-muted)" }}>
        © 2026 ProjectPranava · Listen. Inquire. Awaken.
      </div>
    </footer>
  );
}
