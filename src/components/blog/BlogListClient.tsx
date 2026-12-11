"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/data/blogs";
import { getBlogIllustration } from "@/lib/editorial-images";

interface BlogListClientProps {
  posts: BlogPost[];
  categories: string[];
}

export default function BlogListClient({
  posts,
  categories,
}: BlogListClientProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch =
        activeCategory === "All" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${p.title} ${p.category} ${p.excerpt} ${p.keywords.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [posts, activeCategory, search]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
      {/* Live Story Search */}
      <div
        style={{
          maxWidth: "540px",
          width: "100%",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "6px 12px 6px 18px",
          borderRadius: "999px",
          background: "var(--bg-card)",
          border: "1px solid var(--line-soft)",
          boxShadow: "0 6px 20px rgba(43, 51, 82, 0.05)",
        }}
      >
        <Search size={17} style={{ color: "var(--gold-text)", flexShrink: 0 }} />
        <label
          htmlFor="blog-search-input"
          style={{
            position: "absolute",
            width: "1px",
            height: "1px",
            overflow: "hidden",
            clip: "rect(0 0 0 0)",
          }}
        >
          Search sacred stories
        </label>
        <input
          id="blog-search-input"
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search stories (e.g. Ganesha, Kanchipuram, ocean, tapas)..."
          style={{
            flex: 1,
            minWidth: 0,
            border: 0,
            background: "transparent",
            fontFamily: "inherit",
            fontSize: "15px",
            color: "var(--indigo)",
            height: "40px",
            outline: "none",
          }}
        />
        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear story search"
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              border: 0,
              background: "var(--bg-sand)",
              color: "var(--indigo)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter stories by topic"
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        {["All", ...categories].map((cat) => {
          const active = cat === activeCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={active}
              className="interactive-pill"
              style={{
                minHeight: "40px",
                padding: "0 18px",
                borderRadius: "999px",
                border: `1px solid ${active ? "var(--indigo)" : "var(--line-soft)"}`,
                background: active ? "var(--indigo)" : "var(--bg-card)",
                color: active ? "var(--bg-cream)" : "var(--indigo)",
                fontFamily: "inherit",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "48px 24px",
            background: "var(--bg-card)",
            border: "1px solid var(--line-card)",
            borderRadius: "20px",
          }}
        >
          <p style={{ margin: "0 0 12px", fontSize: "18px", color: "var(--indigo)" }}>
            No stories matched “{search}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("All");
            }}
            className="interactive-pill"
            style={{
              minHeight: "42px",
              padding: "0 20px",
              borderRadius: "999px",
              border: "1px solid var(--gold-border)",
              background: "var(--bg-cream)",
              color: "var(--indigo)",
              fontFamily: "inherit",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "22px",
          }}
        >
          {filtered.map((post) => {
            const art = getBlogIllustration(post.slug);
            return (
              <article
                key={post.slug}
                className="interactive-card"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--line-card)",
                  borderRadius: "20px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Link
                  href={post.urlPath}
                  style={{
                    position: "relative",
                    display: "block",
                    width: "100%",
                    aspectRatio: "16 / 9",
                    borderBottom: "1px solid var(--line-row)",
                  }}
                >
                  <Image
                    src={art.src}
                    alt={art.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 340px"
                    style={{ objectFit: "cover" }}
                  />
                </Link>

                <div
                  style={{
                    padding: "24px 26px 28px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--gold-text)",
                    }}
                  >
                    {post.category}
                  </div>
                  <h2
                    className="font-heading"
                    style={{
                      margin: 0,
                      fontSize: "24px",
                      lineHeight: 1.3,
                      color: "var(--indigo)",
                    }}
                  >
                    <Link href={post.urlPath}>{post.title}</Link>
                  </h2>
                  <p style={{ margin: 0, fontSize: "16px", flex: 1 }}>
                    {post.excerpt}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      paddingTop: "8px",
                      fontSize: "14px",
                      fontWeight: 700,
                    }}
                  >
                    <Link href={post.urlPath}>Read full story →</Link>
                    <span style={{ color: "var(--ink-muted)", fontWeight: 600 }}>
                      {Math.max(4, Math.round(post.wordCount / 180))} min read
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
