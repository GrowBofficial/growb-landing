import React from "react";

interface DemoMobileDockProps {
  children: React.ReactNode;
  tone?: "light" | "dark";
}

export function DemoMobileDock({ children, tone = "light" }: DemoMobileDockProps) {
  const surface =
    tone === "dark"
      ? "border-white/15 bg-[var(--yy-night,#0b121b)] shadow-[0_-10px_28px_rgba(0,0,0,0.32)]"
      : "border-[#19251f]/15 bg-white";

  return (
    <div
      className={`sticky bottom-0 z-30 mt-auto border-t px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 empty:hidden md:hidden ${surface}`}
    >
      {children}
    </div>
  );
}
