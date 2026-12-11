import type { Metadata } from "next";
import BlogListClient from "@/components/blog/BlogListClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_POSTS, getBlogCategories } from "@/data/blogs";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Sacred Stories & Spiritual Teachings",
  description:
    "Read original, reviewed articles on Ganesha, Murugan, Ayyappa, Shiva and Parvati, Vishnu, Brahma, Lakshmi and the Mahavidyas—written for daily life.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogIndexPage() {
  const categories = getBlogCategories();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: SITE_CONFIG.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Stories & Blog",
              item: `${SITE_CONFIG.url}/blog`,
            },
          ],
        }}
      />

      <section
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "48px 24px 48px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        <div
          style={{
            fontSize: "13px",
            fontWeight: 700,
            color: "var(--gold-text)",
          }}
        >
          Stories &amp; Traditions
        </div>
        <h1
          className="font-heading"
          style={{
            margin: 0,
            fontSize: "clamp(34px, 5vw, 52px)",
            lineHeight: 1.2,
            color: "var(--indigo)",
          }}
        >
          Sacred Stories &amp; Teachings
        </h1>
        <p style={{ margin: 0, fontSize: "19px" }}>
          Original essays exploring Puranic stories, temple traditions, and how
          timeless devotion meets everyday life.
        </p>
      </section>

      <section
        style={{
          maxWidth: "1060px",
          margin: "0 auto",
          padding: "0 24px 88px",
        }}
      >
        <BlogListClient posts={BLOG_POSTS} categories={categories} />
      </section>
    </>
  );
}
