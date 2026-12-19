"use client";

import React, { useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Clock,
  Globe,
  Radar,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

export interface ReportLoadingStageProps {
  targetUrl?: string;
  targetDomain?: string;
  jobStatus?: "initiating" | "queued" | "running";
  retryAttempt?: number;
}

const PROGRESS_STEPS = [
  {
    id: "connect",
    label: "Siteye bağlanılıyor ve temel yapı bilgileri toplanıyor...",
    sublabel: "Sunucu yanıt süresi, yönlendirmeler ve sayfa iskeleti inceleniyor",
    icon: Globe,
    thresholdSec: 0,
  },
  {
    id: "performance",
    label: "Sayfa açılış hızı ve performans verileri ölçülüyor...",
    sublabel: "Mobil ve masaüstü yüklenme metrikleri ile görsel kararlılık hesaplanıyor",
    icon: Zap,
    thresholdSec: 7,
  },
  {
    id: "seo",
    label: "Arama motoru (SEO) görünürlüğü ve içerik sinyalleri taranıyor...",
    sublabel:
      "Başlık yapısı, meta etiketler ve organik bulunabilirlik kriterleri değerlendiriliyor",
    icon: Search,
    thresholdSec: 15,
  },
  {
    id: "trust",
    label: "Erişilebilirlik ve teknik güven kriterleri kontrol ediliyor...",
    sublabel:
      "Kullanıcı deneyimi engelleri, SSL/güvenlik başlıkları ve mobil uyumluluk test ediliyor",
    icon: ShieldCheck,
    thresholdSec: 23,
  },
  {
    id: "insights",
    label: "Bulgular analiz ediliyor ve sitenize özel öneriler hazırlanıyor...",
    sublabel: "Tespitler puanlanarak önceliklendirilmiş aksiyon kartlarına dönüştürülüyor",
    icon: Sparkles,
    thresholdSec: 31,
  },
] as const;

function formatElapsedTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export const ReportLoadingStage: React.FC<ReportLoadingStageProps> = ({
  targetUrl,
  targetDomain,
  jobStatus = "running",
  retryAttempt = 0,
}) => {
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const diff = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
      setElapsedSec(diff);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Determine current active step index smoothly based on elapsed time
  let activeStepIndex = 0;
  for (let i = PROGRESS_STEPS.length - 1; i >= 0; i -= 1) {
    const candidateStep = PROGRESS_STEPS[i];
    if (candidateStep && elapsedSec >= candidateStep.thresholdSec) {
      activeStepIndex = i;
      break;
    }
  }
  const currentStep = PROGRESS_STEPS[activeStepIndex] ?? PROGRESS_STEPS[0];

  // Visual progress estimate (asymptotically approaches 94% until server finishes)
  const visualProgress = Math.min(94, Math.round(12 + 82 * (1 - Math.exp(-elapsedSec / 28))));

  const displayTarget = targetDomain || targetUrl || "Hedef Web Sitesi";
  const statusBadgeText =
    jobStatus === "initiating"
      ? "Analiz Başlatılıyor"
      : jobStatus === "queued"
        ? "Analiz Sırasında"
        : "Canlı Tarama Devam Ediyor";

  return (
    <section
      aria-labelledby="report-loading-heading"
      data-testid="report-loading-stage"
      className="relative mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-12 -z-10 h-80 w-80 -translate-x-1/2 rounded-full bg-[#FFC300]/15 blur-[110px]"
      />

      <div className="overflow-hidden rounded-[2rem] border border-[#FFC300]/25 bg-[#121212]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.85)] sm:p-10">
        {/* Top Header Pill & Live Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-6">
          <div className="inline-flex min-w-0 max-w-full items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2">
            <Globe className="h-4 w-4 shrink-0 text-[#FFC300]" aria-hidden="true" />
            <span className="truncate font-mono text-xs font-bold text-white sm:text-sm">
              {displayTarget}
            </span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#FFC300]/35 bg-[#FFC300]/15 px-3.5 py-1.5 text-xs font-bold text-[#FFC300]">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFC300] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FFC300]" />
            </span>
            <span>{statusBadgeText}</span>
          </div>
        </div>

        {/* Center Hero Scanner + Prominent Elapsed Time Counter */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#FFC300]">
              <Radar className="h-4 w-4 animate-spin-slow" aria-hidden="true" />
              <span>GrowB Dijital Performans Motoru</span>
            </p>
            <h1
              id="report-loading-heading"
              className="mt-2 font-sans text-2xl font-black tracking-tight text-white sm:text-3xl"
            >
              Web Siteniz Derinlemesine İnceleniyor
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              Detaylı hız, SEO, erişilebilirlik ve güven analizi genellikle{" "}
              <strong className="font-bold text-white">30–90 saniye</strong> sürmektedir. Raporunuz
              hazır olduğunda bu ekran otomatik olarak sonuç tablosuna dönüşecektir.
            </p>
            {retryAttempt > 0 && (
              <p className="mt-2 text-xs font-medium text-amber-300">
                Aynı site için devam eden analiz sırası kontrol ediliyor ({retryAttempt}/3)...
              </p>
            )}
          </div>

          {/* Prominent Live Elapsed Time Counter Card */}
          <div className="lg:col-span-5">
            <div
              data-testid="report-elapsed-timer"
              className="flex flex-col items-center justify-center rounded-2xl border border-[#FFC300]/30 bg-gradient-to-b from-[#1D190B] to-[#111111] p-5 text-center shadow-inner"
            >
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-200/90">
                <Clock className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
                <span>Geçen Süre</span>
              </div>

              <div className="mt-1.5 font-mono text-4xl font-black tabular-nums tracking-tight text-[#FFC300] sm:text-5xl">
                {formatElapsedTime(elapsedSec)}
              </div>

              <div className="mt-3 flex w-full items-center gap-3">
                {/* Native <progress> element per Modern Web Guidance */}
                <progress
                  value={visualProgress}
                  max={100}
                  aria-label="Analiz ilerleme durumu"
                  aria-valuetext={`${currentStep.label} (%${visualProgress})`}
                  className="sr-only"
                />
                <div
                  aria-hidden="true"
                  className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FFC300] via-[#FFD54F] to-[#FFA000] transition-all duration-700 ease-out"
                    style={{ width: `${visualProgress}%` }}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs font-bold tabular-nums text-neutral-300"
                >
                  %{visualProgress}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Progressive Non-Technical Turkish Activity Steps */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
              <Activity className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
              <span>Canlı İşlem Adımları</span>
            </h2>
            <span className="font-mono text-xs text-neutral-400">
              Adım {activeStepIndex + 1} / {PROGRESS_STEPS.length}
            </span>
          </div>

          <ol className="space-y-3">
            {PROGRESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = index < activeStepIndex;
              const isCurrent = index === activeStepIndex;

              return (
                <li
                  key={step.id}
                  data-testid={`loading-step-${step.id}`}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`flex items-start gap-3.5 rounded-2xl border p-4 transition-all duration-500 ${
                    isCurrent
                      ? "border-[#FFC300]/50 bg-[#FFC300]/10 shadow-[0_0_30px_rgba(255,195,0,0.12)]"
                      : isCompleted
                        ? "border-emerald-500/25 bg-emerald-500/[0.06]"
                        : "border-white/10 bg-white/[0.02] opacity-60"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                      isCurrent
                        ? "border-[#FFC300] bg-[#FFC300] text-[#0A0A0A]"
                        : isCompleted
                          ? "border-emerald-500/40 bg-emerald-500/20 text-emerald-400"
                          : "border-white/15 bg-white/5 text-neutral-400"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <Icon
                        className={`h-5 w-5 ${isCurrent ? "animate-pulse" : ""}`}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`text-sm font-bold sm:text-base ${
                          isCurrent
                            ? "text-white"
                            : isCompleted
                              ? "text-emerald-200"
                              : "text-neutral-300"
                        }`}
                      >
                        {step.label}
                      </p>

                      {isCurrent && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC300]/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#FFC300]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 animate-ping rounded-full bg-[#FFC300]"
                          />
                          İşleniyor
                        </span>
                      )}
                      {isCompleted && (
                        <span className="font-mono text-[11px] font-bold text-emerald-400">
                          Tamamlandı
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-400">{step.sublabel}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
