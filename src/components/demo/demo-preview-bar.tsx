"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Clock, Sparkles } from "lucide-react";
import { formatRemainingTimeTr } from "@/lib/growb-demo-types";
import { SITE_CONFIG } from "@/lib/site-config";

export interface DemoPreviewBarProps {
  businessName: string;
  expiresAt: string;
  remainingSeconds: number;
  isPreview?: boolean;
}

export function DemoPreviewBar({
  businessName,
  expiresAt,
  remainingSeconds,
  isPreview = false,
}: DemoPreviewBarProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(Math.max(0, Math.floor(remainingSeconds)));

  useEffect(() => {
    const expiryMs = Date.parse(expiresAt);
    const hasValidExpiry = Number.isFinite(expiryMs);

    const tick = () => {
      if (hasValidExpiry) {
        const diff = Math.max(0, Math.floor((expiryMs - Date.now()) / 1000));
        setSecondsLeft(diff);
      } else {
        setSecondsLeft((prev) => Math.max(0, prev - 30));
      }
    };

    const intervalId = window.setInterval(tick, 30_000);
    return () => window.clearInterval(intervalId);
  }, [expiresAt]);

  const countdownText = formatRemainingTimeTr(secondsLeft);
  const publishHref = SITE_CONFIG.getWhatsappUrl(
    `Merhaba, ${businessName} için hazırlanan demo web sitesini inceledim. Bu siteyi yayına almak için bilgi alabilir miyim?`
  );

  return (
    <aside
      aria-label="Demo önizleme bilgi çubuğu"
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0F17]/95 text-white shadow-sm backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC300]/35 bg-[#FFC300]/15 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC300]">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>GrowB Önizleme</span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-0.5 text-xs font-medium text-slate-200">
            <Clock className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
            <span>
              Kalan süre: <strong className="font-semibold text-white">{countdownText}</strong>
            </span>
          </span>

          {isPreview && (
            <span className="hidden rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 sm:inline-flex">
              Yönetici Önizlemesi
            </span>
          )}
        </div>

        <a
          href={publishHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC300] px-3.5 py-1.5 text-xs font-extrabold text-[#0A0A0A] shadow-sm transition-all hover:bg-[#FFA000] active:scale-[0.98]"
        >
          <span>Bu siteyi yayına al</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
