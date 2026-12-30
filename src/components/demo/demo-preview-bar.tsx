"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Clock, Phone, Sparkles } from "lucide-react";
import {
  buildDemoPublishMessage,
  DEMO_CONTACT_CALL_LABEL,
  resolveDemoContactLinks,
  type DemoContact,
} from "@/lib/demo-contact";
import { formatRemainingTimeTr } from "@/lib/growb-demo-types";

export const DEMO_STARTS_WHEN_SENT_LABEL = "48 saat, gönderilince başlar";

export interface DemoPreviewBarProps {
  businessName: string;
  expiresAt: string;
  remainingSeconds: number;
  startsWhenSent?: boolean;
  isPreview?: boolean;
  contact?: DemoContact | null;
}

export function DemoPreviewBar({
  businessName,
  expiresAt,
  remainingSeconds,
  startsWhenSent = false,
  isPreview = false,
  contact,
}: DemoPreviewBarProps) {
  const [secondsLeft, setSecondsLeft] = useState<number>(Math.max(0, Math.floor(remainingSeconds)));

  useEffect(() => {
    if (startsWhenSent) {
      return;
    }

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
  }, [expiresAt, startsWhenSent]);

  const countdownText = startsWhenSent
    ? DEMO_STARTS_WHEN_SENT_LABEL
    : formatRemainingTimeTr(secondsLeft);
  const { whatsappHref, telHref } = resolveDemoContactLinks(
    contact,
    buildDemoPublishMessage(businessName)
  );

  return (
    <aside
      aria-label="Demo önizleme bilgi çubuğu"
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#0B0F17]/95 text-white shadow-sm backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-2 px-3 py-2 sm:gap-3 sm:px-6 sm:py-2.5">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="sr-only sm:not-sr-only sm:shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC300]/35 bg-[#FFC300]/15 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-[#FFC300]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>GrowB Önizleme</span>
            </span>
          </span>

          <span
            className={`inline-flex min-w-0 shrink items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-200 sm:whitespace-nowrap sm:py-0.5 sm:text-xs ${
              startsWhenSent ? "whitespace-normal leading-tight" : "whitespace-nowrap"
            }`}
          >
            <Clock className="h-3.5 w-3.5 shrink-0 text-[#FFC300]" aria-hidden="true" />
            {startsWhenSent ? (
              <strong className="font-semibold text-white">{countdownText}</strong>
            ) : (
              <span className="truncate">
                <span className="sr-only sm:not-sr-only">Kalan süre: </span>
                <strong className="font-semibold text-white">{countdownText}</strong>
              </span>
            )}
          </span>

          {isPreview && (
            <span className="hidden shrink-0 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 md:inline-flex">
              Yönetici Önizlemesi
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            data-demo-signal-tap="publish"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFC300] px-3 text-[11px] font-extrabold text-[#0A0A0A] shadow-sm transition-all hover:bg-[#FFA000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC300] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F17] active:scale-[0.98] sm:px-3.5 sm:text-xs"
          >
            <span>Bu siteyi yayına al</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          {telHref && (
            <a
              href={telHref}
              aria-label={DEMO_CONTACT_CALL_LABEL}
              title={DEMO_CONTACT_CALL_LABEL}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:border-[#FFC300]/50 hover:bg-white/15 hover:text-[#FFC300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC300] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F17] active:scale-[0.98]"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
