import React from "react";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, MessageSquare, RefreshCw } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export interface ReportByIdErrorProps {
  kind: "not_found" | "error";
  variant: "public" | "panel";
}

export const ReportByIdError: React.FC<ReportByIdErrorProps> = ({ kind, variant }) => {
  const isNotFound = kind === "not_found";
  const titleTr = isNotFound ? "Rapor Bulunamadı" : "Rapor Şu Anda Yüklenemiyor";
  const messageTr = isNotFound
    ? "Aradığınız performans raporu bulunamadı veya bağlantı geçersiz olabilir."
    : "Rapor servisine şu anda ulaşılamıyor. Lütfen birkaç dakika sonra tekrar deneyin.";

  return (
    <section
      role="alert"
      data-testid="report-by-id-error"
      className={`mx-auto w-full max-w-2xl px-4 sm:px-6 ${
        variant === "panel" ? "py-8" : "py-12 sm:py-16"
      }`}
    >
      <div className="overflow-hidden rounded-[2rem] border border-amber-500/30 bg-[#131313] p-6 text-center shadow-2xl sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-500/35 bg-amber-500/15 text-[#FFC300]">
          <AlertTriangle className="h-8 w-8" aria-hidden="true" />
        </div>

        <h1 className="mt-5 font-sans text-2xl font-black tracking-tight text-white sm:text-3xl">
          {titleTr}
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-neutral-300 sm:text-base">
          {messageTr}
        </p>

        {variant === "public" && (
          <>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFC300] px-7 py-3.5 text-sm font-black text-[#0A0A0A] shadow-lg transition-all hover:bg-[#FFA000] sm:w-auto"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Yeni Analiz Başlat</span>
              </Link>

              <a
                href={SITE_CONFIG.getWhatsappUrl(
                  "Merhaba GrowB Dijital, web sitesi performans raporum hakkında destek almak istiyorum."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#FFC300]/40 hover:text-[#FFC300] sm:w-auto"
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Ekibimize Ulaşın</span>
              </a>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-400 transition-colors hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ana Sayfaya Dön</span>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
