"use client";

import React, { useState } from "react";
import { Smartphone } from "lucide-react";
import type { ClientReportDocument } from "@/lib/growb-report-types";

export interface ReportScreenshotCardProps {
  report: ClientReportDocument;
  domain?: string;
  onLoadError?: () => void;
}

export const ReportScreenshotCard: React.FC<ReportScreenshotCardProps> = ({
  report,
  domain,
  onLoadError,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!report.screenshotUrl || !report.screenshotUrl.trim() || hasError) {
    return null;
  }

  const displayDomain = domain || "ornekfirma.com";

  return (
    <figure
      data-testid="report-screenshot-card"
      className="border-white/12 flex h-full flex-col justify-between rounded-3xl border bg-[#141414] p-6 shadow-xl"
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFC300]/30 bg-[#FFC300]/10 text-[#FFC300]">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-black text-white">Mobil Görünüm Önizlemesi</h2>
            <p className="text-xs text-neutral-400">
              Canlı tarama anındaki gerçek mobil ekran yakalaması
            </p>
          </div>
        </div>
      </div>

      {/* Smartphone Hardware Bezel Frame */}
      <div className="mx-auto my-2 w-full max-w-[240px]">
        <div className="relative overflow-hidden rounded-[2.2rem] border-[6px] border-[#282828] bg-[#0A0A0A] shadow-[0_20px_50px_rgba(0,0,0,0.8)] ring-1 ring-white/15">
          {/* Dynamic Island / Speaker Bar */}
          <div className="flex items-center justify-center bg-[#0F0F0F] pb-1.5 pt-2">
            <div
              aria-hidden="true"
              className="h-3.5 w-20 rounded-full bg-black ring-1 ring-white/10"
            />
          </div>

          {/* Mini Mobile Browser Address Pill */}
          <div className="border-b border-white/10 bg-[#141414] px-3 py-1.5 text-center">
            <span className="block truncate font-mono text-[10px] font-medium text-neutral-300">
              {displayDomain}
            </span>
          </div>

          {/* Captured Mobile Screenshot */}
          <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#0D0D0D]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={report.screenshotUrl}
              alt={`${displayDomain} mobil görünüm ekran görüntüsü`}
              onError={() => {
                setHasError(true);
                onLoadError?.();
              }}
              className="block h-full w-full object-cover object-top"
            />
          </div>

          {/* Home Indicator Bar */}
          <div className="flex items-center justify-center bg-[#0F0F0F] py-2">
            <div aria-hidden="true" className="h-1 w-20 rounded-full bg-white/25" />
          </div>
        </div>
      </div>

      <figcaption className="mt-4 border-t border-white/10 pt-3 text-center text-xs text-neutral-400">
        Ziyaretçilerin %75&apos;inden fazlası sitenizi ilk kez bu mobil perspektiften deneyimler.
      </figcaption>
    </figure>
  );
};
