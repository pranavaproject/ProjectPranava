import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import MarkdownContent from "@/components/blog/MarkdownContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { getBlogIllustration } from "@/lib/editorial-images";
import { SITE_CONFIG } from "@/lib/site-config";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  const art = getBlogIllustration(post.slug);

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates: {
      canonical: post.urlPath,
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: `${SITE_CONFIG.url}${post.urlPath}`,
      images: [
        {
          url: art.src,
          alt: art.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [art.src],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const publishedSlugs = new Set(BLOG_POSTS.map((b) => b.urlPath));
  const validRelated = post.relatedLinks.filter((l) =>
    publishedSlugs.has(l.href)
  );
  const art = getBlogIllustration(post.slug);

  return (
    <>
      <ReadingProgressBar />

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
              name: "Stories",
              item: `${SITE_CONFIG.url}/blog`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: `${SITE_CONFIG.url}${post.urlPath}`,
            },
          ],
        }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: post.title,
          description: post.metaDescription,
          image: `${SITE_CONFIG.url}${art.src}`,
          inLanguage: "en",
          datePublished: SITE_CONFIG.publishedDateIso,
          dateModified: SITE_CONFIG.publishedDateIso,
          author: {
            "@type": "Organization",
            name: SITE_CONFIG.editorialCredit,
          },
          publisher: {
            "@type": "Organization",
            name: SITE_CONFIG.name,
            url: SITE_CONFIG.url,
          },
          mainEntityOfPage: `${SITE_CONFIG.url}${post.urlPath}`,
        }}
      />

      <article
        style={{
          maxWidth: "760px",
          margin: "0 auto",
          padding: "40px 24px 88px",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
          <Link href="/">Home</Link> &nbsp;/&nbsp;{" "}
          <Link href="/blog">Stories</Link> &nbsp;/&nbsp; {post.category}
        </div>

        <header
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            borderBottom: "1px solid var(--line-soft)",
            paddingBottom: "24px",
          }}
        >
          <div
            style={{
              fontSize: "13px",
              fontWeight: 700,
              color: "var(--gold-text)",
            }}
          >
            {post.category} · {Math.max(4, Math.round(post.wordCount / 180))} min
            read
          </div>
          <h1
            className="font-heading"
            style={{
              margin: 0,
              fontSize: "clamp(32px, 4.5vw, 46px)",
              lineHeight: 1.2,
              color: "var(--indigo)",
            }}
          >
            {post.title}
          </h1>
          <div style={{ fontSize: "14px", color: "var(--ink-muted)" }}>
            Written &amp; reviewed by {SITE_CONFIG.editorialCredit} · Updated{" "}
            {SITE_CONFIG.effectiveDate}
          </div>
        </header>

        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            borderRadius: "20px",
            overflow: "hidden",
            border: "1px solid var(--line-card)",
          }}
        >
          <Image
            src={art.src}
            alt={art.alt}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 760px"
            style={{ objectFit: "cover" }}
          />
        </div>

        <MarkdownContent content={post.content} />

        {validRelated.length > 0 && (
          <aside
            aria-labelledby="related-stories-heading"
            style={{
              marginTop: "24px",
              paddingTop: "32px",
              borderTop: "1px solid var(--line-soft)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <h2
              id="related-stories-heading"
              className="font-heading"
              style={{
                margin: 0,
                fontSize: "26px",
                color: "var(--indigo)",
              }}
            >
              Continue reading
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "16px",
              }}
            >
              {validRelated.map((rel) => (
                <Link
                  key={rel.href}
                  href={rel.href}
                  className="interactive-card"
                  style={{
                    background: "var(--bg-card)",
                    border: "1px solid var(--line-card)",
                    borderRadius: "16px",
                    padding: "20px 22px",
                    fontWeight: 700,
                    color: "var(--indigo)",
                  }}
                >
                  {rel.title} →
                </Link>
              ))}
            </div>
          </aside>
        )}

        <nav
          aria-label="Story navigation"
          style={{
            marginTop: "12px",
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            fontWeight: 700,
          }}
        >
          <Link
            href="/blog"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "46px",
              padding: "0 22px",
              border: "1px solid var(--gold-border)",
              borderRadius: "999px",
            }}
          >
            ← All sacred stories
          </Link>
          <Link
            href="/bhagavad-gita"
            className="interactive-pill"
            style={{
              display: "inline-flex",
              alignItems: "center",
              minHeight: "46px",
              padding: "0 22px",
              border: "1px solid var(--gold-border)",
              borderRadius: "999px",
            }}
          >
            Explore Bhagavad Gita
          </Link>
        </nav>
      </article>
    </>
  );
}
