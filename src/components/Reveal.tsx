"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Smooth scroll-triggered fade-and-rise reveal respecting prefers-reduced-motion via CSS.
 */
export default function Reveal({
  children,
  delayMs = 0,
  className = "",
  style,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  // Start visible so SSR HTML, search crawlers, and print views never see opacity: 0.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    // Only animate elements that start below the initial viewport, with a safety fallback.
    setVisible(false);

    const fallbackTimer = window.setTimeout(() => {
      setVisible(true);
    }, 900);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            window.clearTimeout(fallbackTimer);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -12px 0px" }
    );

    observer.observe(el);
    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal-block ${className}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(14px)",
        transition: `opacity 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 550ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
