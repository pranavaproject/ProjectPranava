import React from "react";

/**
 * Render safe inline **bold** segments within a paragraph without raw HTML injection.
 */
function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} style={{ color: "var(--indigo)" }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function MarkdownContent({ content }: { content: string }) {
  const blocks = content
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {blocks.map((block, idx) => {
        if (block.startsWith("## ")) {
          return (
            <h2
              key={idx}
              className="font-heading"
              style={{
                margin: "16px 0 0",
                fontSize: "30px",
                lineHeight: 1.3,
                color: "var(--indigo)",
              }}
            >
              {block.slice(3).trim()}
            </h2>
          );
        }

        return (
          <p key={idx} style={{ margin: 0 }}>
            {renderInlineBold(block)}
          </p>
        );
      })}
    </div>
  );
}
