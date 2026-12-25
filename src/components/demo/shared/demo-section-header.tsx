import React from "react";

export interface DemoSectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function DemoSectionHeader({
  index,
  eyebrow,
  title,
  lead,
  tone = "light",
  align = "left",
  className = "",
}: DemoSectionHeaderProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <div className={`${isCenter ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
          isCenter ? "justify-center" : ""
        }`}
        style={{ color: isDark ? "var(--demo-primary-on-dark)" : "var(--demo-primary-ink)" }}
      >
        <span
          className="inline-flex items-center rounded-full border px-2.5 py-0.5"
          style={
            isDark
              ? {
                  backgroundColor: "rgba(255,255,255,0.1)",
                  borderColor: "rgba(255,255,255,0.18)",
                  color: "#FFFFFF",
                }
              : {
                  backgroundColor: "var(--demo-primary-soft)",
                  borderColor: "var(--demo-primary-soft-border)",
                  color: "var(--demo-primary-ink)",
                }
          }
        >
          {index}
        </span>
        <span className={isDark ? "text-white/75" : ""}>/ {eyebrow}</span>
      </div>

      <h2
        className={`mt-3.5 text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl ${
          isDark ? "text-white" : "text-[#14181F]"
        }`}
      >
        {title}
      </h2>

      {lead && (
        <p
          className={`mt-3.5 text-base leading-[1.68] sm:text-[17px] ${
            isCenter ? "mx-auto max-w-[54ch]" : "max-w-[58ch]"
          } ${isDark ? "text-white/75" : "text-[#4B5563]"}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
