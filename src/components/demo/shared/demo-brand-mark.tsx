import React from "react";
import { MapPin } from "lucide-react";
import { getBusinessInitials } from "@/lib/growb-demo-types";

export interface DemoBrandMarkProps {
  businessName: string;
  subtitle?: string;
  tone?: "dark" | "light";
  compact?: boolean;
}

export function DemoBrandMark({
  businessName,
  subtitle,
  tone = "dark",
  compact = false,
}: DemoBrandMarkProps) {
  const initials = getBusinessInitials(businessName);
  const isDark = tone === "dark";

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div
        aria-hidden="true"
        className={`flex shrink-0 items-center justify-center rounded-xl border font-extrabold tracking-tight shadow-sm ${
          compact ? "h-9 w-9 text-xs" : "h-10 w-10 text-sm"
        }`}
        style={{
          backgroundColor: isDark ? "var(--demo-cta-dark-bg)" : "var(--demo-cta-light-bg)",
          color: isDark ? "var(--demo-cta-dark-fg)" : "var(--demo-cta-light-fg)",
          borderColor: isDark ? "rgba(255,255,255,0.16)" : "var(--demo-cta-light-border)",
        }}
      >
        {initials}
      </div>
      <div className="min-w-0">
        <p
          className={`line-clamp-1 font-bold leading-tight tracking-[-0.02em] ${
            compact ? "text-sm" : "text-[15px] sm:text-base"
          } ${isDark ? "text-white" : "text-[#14181F]"}`}
          title={businessName}
        >
          {businessName}
        </p>
        {subtitle && (
          <p
            className={`mt-0.5 flex items-center gap-1 truncate font-mono text-[11px] uppercase tracking-[0.06em] ${
              isDark ? "text-white/70" : "text-[#57606F]"
            }`}
          >
            <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span className="truncate">{subtitle}</span>
          </p>
        )}
      </div>
    </div>
  );
}
