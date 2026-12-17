import Link from "next/link";

export default function NotFound() {
  return (
    <section
      style={{
        maxWidth: "680px",
        margin: "0 auto",
        padding: "88px 24px",
        textAlign: "center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "18px",
      }}
    >
      <div
        style={{
          fontSize: "13px",
          fontWeight: 700,
          color: "var(--gold-text)",
        }}
      >
        Page not found
      </div>
      <h1
        className="font-heading"
        style={{
          margin: 0,
          fontSize: "clamp(32px, 4.5vw, 46px)",
          color: "var(--indigo)",
        }}
      >
        We could not find that page
      </h1>
      <p style={{ margin: 0, color: "var(--ink-body)" }}>
        The link may have moved or been mistyped. You can return home, explore
        the Bhagavad Gita study library, read our sacred stories, or contact us.
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "12px",
          marginTop: "8px",
          fontWeight: 700,
        }}
      >
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "46px",
            padding: "0 24px",
            borderRadius: "999px",
            background: "var(--indigo)",
            color: "var(--bg-cream)",
          }}
        >
          Go Home
        </Link>
        <Link
          href="/bhagavad-gita"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "46px",
            padding: "0 24px",
            borderRadius: "999px",
            border: "1px solid var(--gold-border)",
          }}
        >
          Bhagavad Gita
        </Link>
        <Link
          href="/blog"
          style={{
            display: "inline-flex",
            alignItems: "center",
            minHeight: "46px",
            padding: "0 24px",
            borderRadius: "999px",
            border: "1px solid var(--gold-border)",
          }}
        >
          Sacred Stories
        </Link>
      </div>
    </section>
  );
}
