"use client";

import React, { useId, useRef, useState } from "react";
import { AlertCircle, ArrowRight, Gauge, Globe, ShieldCheck } from "lucide-react";
import { normalizeWebsiteUrl } from "@/lib/growb-report-types";
import { ReportLaunchModal } from "./report-launch-modal";

export const HomeReportBanner: React.FC = () => {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);

  const [rawUrl, setRawUrl] = useState("");
  const [inlineWarning, setInlineWarning] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalInitialUrl, setModalInitialUrl] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = e.target.value;
    setRawUrl(nextValue);
    if (inlineWarning && normalizeWebsiteUrl(nextValue).ok) {
      setInlineWarning(null);
    }
  };

  const handleBannerSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = rawUrl.trim();

    if (!trimmed) {
      setInlineWarning(
        "Analize başlamak için lütfen web sitenizin adresini giriniz (Örn: ornekfirma.com)."
      );
      inputRef.current?.focus();
      return;
    }

    const check = normalizeWebsiteUrl(trimmed);
    if (!check.ok) {
      setInlineWarning(check.errorTr);
      inputRef.current?.focus();
      return;
    }

    setInlineWarning(null);
    setModalInitialUrl(check.url);
    setIsModalOpen(true);
  };

  return (
    <section
      aria-label="Ücretsiz Web Sitesi Performans Analizi"
      data-testid="home-report-banner"
      className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 sm:pt-28 lg:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#FFC300]/35 bg-gradient-to-br from-[#16140D]/95 via-[#111111]/95 to-[#0D0D0D]/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.75),0_0_40px_rgba(255,195,0,0.08)] backdrop-blur-xl sm:p-6 lg:px-8 lg:py-6">
        {/* Subtle Gold Ambient Accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 -top-20 h-52 w-52 rounded-full bg-[#FFC300]/10 blur-[80px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-[#FFC300]/[0.07] blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#FFC300]/60 to-transparent"
        />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          {/* Left Copy Block */}
          <div className="max-w-xl">
            <div className="mb-2 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC300]/35 bg-[#FFC300]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FFC300]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFC300]" />
                <Gauge className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
                <span>Ücretsiz Canlı Analiz</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-neutral-400">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                <span>Hız • SEO • Erişilebilirlik • Güven</span>
              </span>
            </div>

            <h2 className="font-sans text-lg font-black tracking-tight text-white sm:text-2xl">
              Siteniz mi var? <span className="text-[#FFC300]">Hemen performansını ölçün:</span>
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-neutral-300 sm:text-sm">
              Hız, SEO, erişilebilirlik ve güven skorunuzu saniyeler içinde raporlayın; sitenize
              özel büyüme önerilerini PDF olarak indirin.
            </p>
          </div>

          {/* Right Form Block */}
          <div className="w-full lg:max-w-xl">
            <form
              onSubmit={handleBannerSubmit}
              noValidate
              className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <label htmlFor={inputId} className="sr-only">
                  Analiz edilecek web sitesi adresi
                </label>
                <Globe
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFC300]"
                />
                <input
                  ref={inputRef}
                  id={inputId}
                  name="url"
                  type="text"
                  inputMode="url"
                  autoComplete="url"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="go"
                  placeholder="https://ornekfirma.com"
                  value={rawUrl}
                  onChange={handleInputChange}
                  aria-invalid={inlineWarning ? "true" : "false"}
                  aria-describedby={inlineWarning ? errorId : undefined}
                  data-testid="home-report-url-input"
                  className={`min-h-[50px] w-full rounded-2xl border bg-[#0A0A0A]/90 py-3 pl-11 pr-4 text-base text-white placeholder-neutral-500 shadow-inner transition-colors ${
                    inlineWarning
                      ? "border-red-500/80 bg-red-950/20"
                      : "border-white/20 hover:border-[#FFC300]/50 focus:border-[#FFC300]"
                  }`}
                />
              </div>

              <button
                type="submit"
                data-testid="home-report-analyze-btn"
                className="group inline-flex min-h-[50px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#FFC300] px-6 py-3 text-sm font-black tracking-tight text-[#0A0A0A] shadow-[0_10px_30px_rgba(255,195,0,0.3)] transition-all hover:scale-[1.02] hover:bg-[#FFA000] active:scale-[0.98] sm:text-base"
              >
                <span>Şimdi Analiz Et</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[3] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </form>

            {inlineWarning && (
              <div
                id={errorId}
                role="alert"
                data-testid="home-report-url-warning"
                className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-500/45 bg-amber-500/10 px-3.5 py-2 text-xs font-semibold text-amber-200"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FFC300]"
                  aria-hidden="true"
                />
                <span>{inlineWarning}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <ReportLaunchModal
        isOpen={isModalOpen}
        initialUrl={modalInitialUrl}
        onClose={() => setIsModalOpen(false)}
      />
    </section>
  );
};
