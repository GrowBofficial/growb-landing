import React from "react";

interface DemoHeadingSwashProps {
  children: React.ReactNode;
  tone?: "light" | "dark";
  block?: boolean;
}

/**
 * Shared editorial serif italic emphasis with a hand-drawn swash underline,
 * matching the first-screen headline craft across light and dark bands.
 */
export function DemoHeadingSwash({
  children,
  tone = "light",
  block = false,
}: DemoHeadingSwashProps) {
  const textColor = tone === "dark" ? "text-white" : "text-[var(--demo-ink)]";
  const strokeColor =
    tone === "dark" ? "text-[var(--demo-footer-accent)]" : "text-[var(--demo-accent)]";

  return (
    <em
      className={`relative ${block ? "block w-fit" : "inline-block"} font-normal italic tracking-[-0.04em] ${textColor}`}
      style={{
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontSize: "1.08em",
        lineHeight: 1.05,
      }}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 310 18"
        fill="none"
        className={`pointer-events-none absolute -bottom-[0.22em] right-0 w-[82%] -rotate-1 ${strokeColor}`}
      >
        <path d="M3 14Q120 -4 306 9Q162 5 3 17Z" fill="currentColor" />
      </svg>
    </em>
  );
}

export function DemoCornerSparks({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 76"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="6"
      className={className}
    >
      <path d="M8 54l29 7M27 18l24 25M67 5l1 26" />
    </svg>
  );
}
