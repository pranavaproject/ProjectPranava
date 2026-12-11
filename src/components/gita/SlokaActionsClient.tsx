"use client";

import { Bookmark, Check, Copy, PenLine } from "lucide-react";
import { useCallback, useState, useSyncExternalStore } from "react";

interface SlokaActionsBarProps {
  slokaId: string;
  heading: string;
  sanskrit: string;
  translation: string;
  urlPath: string;
}

const BOOKMARK_EVENT = "pranava-bookmarks-changed";

function subscribeBookmarks(cb: () => void) {
  window.addEventListener(BOOKMARK_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(BOOKMARK_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function SlokaActionsBar({
  slokaId,
  heading,
  sanskrit,
  translation,
  urlPath,
}: SlokaActionsBarProps) {
  const [copied, setCopied] = useState(false);

  const getSnapshot = useCallback(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("pranava_bookmarks") || "[]"
      ) as string[];
      return saved.includes(slokaId);
    } catch {
      return false;
    }
  }, [slokaId]);

  const bookmarked = useSyncExternalStore(
    subscribeBookmarks,
    getSnapshot,
    () => false
  );

  const handleCopy = async () => {
    const text = `${slokaId} — ${heading}\n\n${sanskrit}\n\n“${translation}”\n\nhttps://www.projectpranava.com${urlPath}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // clipboard blocked
    }
  };

  const handleBookmark = () => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("pranava_bookmarks") || "[]"
      ) as string[];
      const next = saved.includes(slokaId)
        ? saved.filter((id) => id !== slokaId)
        : [...saved, slokaId];
      localStorage.setItem("pranava_bookmarks", JSON.stringify(next));
      window.dispatchEvent(new Event(BOOKMARK_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <button
        type="button"
        onClick={handleCopy}
        className="interactive-pill"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          minHeight: "42px",
          padding: "0 18px",
          borderRadius: "999px",
          border: "1px solid var(--gold-border)",
          background: copied ? "var(--indigo)" : "var(--bg-card)",
          color: copied ? "var(--bg-cream)" : "var(--indigo)",
          fontFamily: "inherit",
          fontSize: "14px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {copied ? <Check size={15} /> : <Copy size={15} />}
        <span>{copied ? "Verse copied" : "Copy verse & link"}</span>
      </button>

      <button
        type="button"
        onClick={handleBookmark}
        aria-pressed={bookmarked}
        className="interactive-pill"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "7px",
          minHeight: "42px",
          padding: "0 18px",
          borderRadius: "999px",
          border: `1px solid ${bookmarked ? "var(--indigo)" : "var(--gold-border)"}`,
          background: bookmarked ? "var(--indigo)" : "var(--bg-card)",
          color: bookmarked ? "var(--bg-cream)" : "var(--indigo)",
          fontFamily: "inherit",
          fontSize: "14px",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        <Bookmark size={15} fill={bookmarked ? "currentColor" : "none"} />
        <span>{bookmarked ? "Saved for reading" : "Save verse"}</span>
      </button>
    </div>
  );
}

const NOTE_EVENT = "pranava-note-changed";

function subscribeNotes(cb: () => void) {
  window.addEventListener(NOTE_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(NOTE_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function SlokaPrivateJournal({
  slokaId,
  prompt,
}: {
  slokaId: string;
  prompt: string;
}) {
  const storageKey = `pranava_note_${slokaId}`;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  const savedNote = useSyncExternalStore(
    subscribeNotes,
    useCallback(() => {
      try {
        return localStorage.getItem(storageKey) || "";
      } catch {
        return "";
      }
    }, [storageKey]),
    () => ""
  );

  const handleToggle = () => {
    if (!open) {
      setDraft(savedNote);
    }
    setOpen((prev) => !prev);
  };

  const saveNote = () => {
    try {
      if (draft.trim()) {
        localStorage.setItem(storageKey, draft);
      } else {
        localStorage.removeItem(storageKey);
      }
      window.dispatchEvent(new Event(NOTE_EVENT));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      aria-label="Pause and reflect"
      style={{
        background: "var(--indigo)",
        color: "var(--bg-cream)",
        padding: "72px 24px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
        }}
      >
        <p
          className="font-heading"
          style={{
            margin: 0,
            fontSize: "clamp(24px, 3vw, 34px)",
            lineHeight: 1.5,
          }}
        >
          {prompt}
        </p>

        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={open}
          className="interactive-pill"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            minHeight: "46px",
            padding: "0 24px",
            borderRadius: "999px",
            border: "1px solid var(--gold-light)",
            background: open ? "transparent" : "var(--bg-cream)",
            color: open ? "var(--bg-cream)" : "var(--indigo)",
            fontFamily: "inherit",
            fontSize: "15px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          <PenLine size={16} />
          <span>
            {open
              ? "Hide private journal"
              : savedNote.trim()
                ? "Edit your private reflection"
                : "Write a private reflection"}
          </span>
        </button>

        {open && (
          <div
            style={{
              width: "100%",
              textAlign: "left",
              background: "rgba(255, 253, 248, 0.08)",
              border: "1px solid rgba(217, 207, 174, 0.35)",
              borderRadius: "18px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <label
              htmlFor={`journal-${slokaId}`}
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "var(--gold-light)",
              }}
            >
              Personal reflection note (saved privately in your browser only)
            </label>
            <textarea
              id={`journal-${slokaId}`}
              rows={3}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write how this verse connects to your week…"
              style={{
                width: "100%",
                padding: "12px 14px",
                borderRadius: "12px",
                border: "1px solid var(--gold-border)",
                background: "var(--bg-card)",
                color: "var(--indigo)",
                fontFamily: "inherit",
                fontSize: "16px",
                resize: "vertical",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span style={{ fontSize: "13px", color: "var(--gold-light)" }}>
                {savedNotice
                  ? "Saved on this device."
                  : "Stored locally on this browser."}
              </span>
              <button
                type="button"
                onClick={saveNote}
                className="interactive-pill"
                style={{
                  minHeight: "40px",
                  padding: "0 20px",
                  borderRadius: "999px",
                  border: 0,
                  background: "var(--bg-cream)",
                  color: "var(--indigo)",
                  fontFamily: "inherit",
                  fontSize: "14px",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Save note
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
