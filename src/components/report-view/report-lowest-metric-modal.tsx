"use client";

import React, { useEffect, useId, useMemo, useRef } from "react";
import { AlertTriangle, OctagonAlert, Phone, TrendingDown, X } from "lucide-react";
import { type ReportSection, getSectionTitleTr } from "@/lib/growb-report-types";
import { trackPhoneClick } from "@/lib/analytics";
import { SITE_CONFIG } from "@/lib/site-config";
import { clampScore, extractScoredSections } from "./report-charts";

export interface ReportLowestMetricModalProps {
  sections: ReportSection[];
  domain: string;
}

/** Delay so the visitor can read the report before the warning popup appears. */
const AUTO_OPEN_DELAY_MS = 10_000;

export function selectLowestMetricSection(sections: ReportSection[]): ReportSection | null {
  if (!Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  const scoredItems = extractScoredSections(sections);

  if (scoredItems.length > 0) {
    const lowestScored = [...scoredItems].sort((a, b) => {
      const scoreDiff = a.score - b.score;
      if (scoreDiff !== 0) return scoreDiff;
      const totalNotesA = a.findingsCount + a.recommendationsCount;
      const totalNotesB = b.findingsCount + b.recommendationsCount;
      return totalNotesB - totalNotesA;
    })[0];

    if (lowestScored) {
      const matched =
        sections.find((s) => s.id === lowestScored.id && typeof s.score === "number") ??
        sections.find((s) => s.id === lowestScored.id);
      if (matched) return matched;
    }
  }

  // Fallback when all section scores are null: pick the section with the most findings
  return (
    [...sections].sort((a, b) => {
      const findingsA = Array.isArray(a.findings) ? a.findings.length : 0;
      const findingsB = Array.isArray(b.findings) ? b.findings.length : 0;
      if (findingsB !== findingsA) return findingsB - findingsA;
      const recsA = Array.isArray(a.recommendations) ? a.recommendations.length : 0;
      const recsB = Array.isArray(b.recommendations) ? b.recommendations.length : 0;
      return recsB - recsA;
    })[0] ?? null
  );
}

function buildUrgentImpactMessageTr(
  sectionId: string,
  metricTitle: string,
  domain: string
): string {
  const normalizedId = sectionId.trim().toLowerCase();

  switch (normalizedId) {
    case "performance":
      return `${domain} sitenizin en zayıf halkası olan ${metricTitle} metriği kırmızı alarm veriyor! Sayfa açılışındaki her saniyelik gecikme şu anda potansiyel müşterilerinizi rakip sitelere kaçırıyor, Google arama görünürlüğünüzü aşağı çekiyor ve reklam ile satış dönüşümlerinizi doğrudan yakıyor!`;
    case "search":
      return `${domain} sitenizin en zayıf halkası olan ${metricTitle} metriği kritik seviyede! Arama motorlarındaki bu teknik kayıplar yüzünden hizmetinizi arayan hazır müşteriler Google'da sizi değil rakiplerinizi buluyor; organik görünürlüğünüz ve dönüşüm potansiyeliniz her gün eriyor!`;
    case "accessibility":
      return `${domain} sitenizin en zayıf halkası olan ${metricTitle} metriği tehlike sınırında! Mobil ve masaüstü ziyaretçilerinizin karşılaştığı deneyim engelleri potansiyel müşterileri siteden hızla uzaklaştırıyor, arama görünürlüğünüzü ve teklif/satış dönüşümlerinizi baltalıyor!`;
    case "trust":
      return `${domain} sitenizin en zayıf halkası olan ${metricTitle} metriği kırmızı alarm veriyor! Teknik altyapı ve güven sinyallerindeki bu zafiyet ziyaretçi güvenini sarsarak potansiyel müşteri kaybına, arama motoru otoritenizin zayıflamasına ve dönüşüm düşüşüne yol açıyor!`;
    default:
      return `${domain} sitenizin en düşük puanlı alanı olan ${metricTitle} kategorisi kritik alarm veriyor! Tespit edilen bu zayıf nokta şu anda potansiyel müşteri kaybına, Google arama görünürlüğünüzün gerilemesine ve dönüşüm oranlarınızın düşmesine neden oluyor!`;
  }
}

export const ReportLowestMetricModal: React.FC<ReportLowestMetricModalProps> = ({
  sections,
  domain,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const hasAutoOpenedRef = useRef(false);
  const pressedOutsideRef = useRef(true);

  const baseId = useId();
  const titleId = `${baseId}-lowest-metric-title`;
  const descId = `${baseId}-lowest-metric-desc`;

  const lowestSection = useMemo(() => selectLowestMetricSection(sections), [sections]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !lowestSection || hasAutoOpenedRef.current) return;

    const timeoutId = window.setTimeout(() => {
      hasAutoOpenedRef.current = true;
      if (!dialog.open) {
        try {
          dialog.showModal();
        } catch {
          // Ignore if showModal is unsupported in a synthetic test environment
        }
      }
    }, AUTO_OPEN_DELAY_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [lowestSection]);

  if (!lowestSection) {
    return null;
  }

  const displayDomain = domain.trim() || "Web Siteniz";
  const metricTitle = getSectionTitleTr(lowestSection.id);
  const hasNumericScore =
    typeof lowestSection.score === "number" && Number.isFinite(lowestSection.score);
  const numericScore = hasNumericScore ? clampScore(lowestSection.score as number) : null;

  const primaryFinding =
    Array.isArray(lowestSection.findings) && lowestSection.findings.length > 0
      ? lowestSection.findings[0]
      : null;
  const primaryRecommendation =
    Array.isArray(lowestSection.recommendations) && lowestSection.recommendations.length > 0
      ? lowestSection.recommendations[0]
      : null;

  const urgentDescription = buildUrgentImpactMessageTr(
    lowestSection.id,
    metricTitle,
    displayDomain
  );

  const isPointerOutsideDialog = (clientX: number, clientY: number, el: HTMLDialogElement) => {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
    return (
      clientX < rect.left || clientX > rect.right || clientY < rect.top || clientY > rect.bottom
    );
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    pressedOutsideRef.current =
      event.target === dialog && isPointerOutsideDialog(event.clientX, event.clientY, dialog);
  };

  const handleDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    const wasPressedOutside = pressedOutsideRef.current;
    pressedOutsideRef.current = true;

    if (!dialog || !dialog.open) return;
    if (event.target !== dialog) return;
    if (wasPressedOutside && isPointerOutsideDialog(event.clientX, event.clientY, dialog)) {
      dialog.close();
    }
  };

  const handleCloseButton = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  };

  const handleNativeClose = () => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
  };

  return (
    <>
      <style>{`
        [data-testid="report-lowest-metric-modal"] *:focus-visible {
          outline: 2px solid #ef4444 !important;
          outline-offset: 2px !important;
        }
        [data-testid="report-lowest-metric-modal"] [data-testid="report-lowest-metric-cta"]:focus-visible {
          outline: 2px solid #6ee7b7 !important;
          outline-offset: 3px !important;
        }
      `}</style>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descId}
        data-testid="report-lowest-metric-modal"
        onClose={handleNativeClose}
        onPointerDown={handlePointerDown}
        onClick={handleDialogClick}
        {...({ closedby: "any" } as Record<string, unknown>)}
        className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-2xl overflow-y-auto rounded-[2rem] border-2 border-red-500/80 bg-gradient-to-b from-[#220404] via-[#140202] to-[#0A0101] p-0 text-white shadow-[0_0_100px_rgba(220,38,38,0.58),0_25px_80px_rgba(0,0,0,0.95)] [&::backdrop]:overflow-hidden [&::backdrop]:overscroll-contain [&::backdrop]:bg-[#090000]/85 [&::backdrop]:backdrop-blur-md [&:modal]:overscroll-contain"
      >
        <div className="relative overflow-hidden p-5 sm:p-7">
          {/* Top Glowing Crimson Hazard Strip */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-red-950 via-red-500 to-red-950"
          />

          {/* Pulsing Hellish Crimson Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 h-48 w-96 -translate-x-1/2 animate-pulse rounded-full bg-red-600/25 blur-3xl"
          />

          {/* Top-Right Close Button */}
          <button
            type="button"
            onClick={handleCloseButton}
            aria-label="Kritik uyarı penceresini kapat"
            data-testid="report-lowest-metric-close"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-red-500/40 bg-red-950/60 text-red-200 transition-colors hover:border-red-400 hover:bg-red-900/70 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Exclamation Emblem & Critical Header */}
          <div className="relative flex flex-col items-start gap-3.5 pr-11 sm:flex-row sm:items-center">
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 animate-ping rounded-2xl bg-red-600/35"
              />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-red-400/80 bg-gradient-to-br from-red-600 via-red-700 to-red-950 shadow-[0_0_30px_rgba(239,68,68,0.75)]">
                <OctagonAlert className="h-7 w-7 stroke-[2.4] text-white" aria-hidden="true" />
              </div>
              <span
                aria-hidden="true"
                className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-red-300/80 bg-red-600 font-mono text-xs font-black text-white shadow-[0_0_12px_rgba(239,68,68,0.9)]"
              >
                !
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-red-500/60 bg-red-600/20 px-3 py-1 font-mono text-[11px] font-black uppercase tracking-wider text-red-200 shadow-[0_0_18px_rgba(220,38,38,0.3)]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
                <span>EN DÜŞÜK METRİK • ACİL MÜDAHALE GEREKLİ!</span>
              </div>

              <h1
                id={titleId}
                className="mt-2 font-sans text-xl font-black tracking-tight text-white sm:text-2xl"
              >
                DİKKAT! KRİTİK ZAYIF NOKTA TESPİT EDİLDİ!
              </h1>
            </div>
          </div>

          {/* Lowest Metric Score Card & Red Danger Meter */}
          <div className="relative mt-4 rounded-2xl border border-red-500/50 bg-gradient-to-br from-red-950/75 via-[#190303] to-[#0E0101] p-4 shadow-[inset_0_0_30px_rgba(220,38,38,0.18)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="flex items-center gap-1.5 font-mono text-[11px] font-extrabold uppercase tracking-wider text-red-300">
                  <TrendingDown className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
                  <span>ALARM VEREN EN ZAYIF METRİK</span>
                </span>
                <p className="mt-0.5 font-sans text-xl font-black tracking-tight text-white sm:text-2xl">
                  {metricTitle}!
                </p>
              </div>

              <div className="flex items-baseline gap-1 rounded-xl border border-red-500/45 bg-[#120101]/90 px-3.5 py-2 shadow-[0_0_24px_rgba(239,68,68,0.3)]">
                {numericScore !== null ? (
                  <>
                    <span className="font-mono text-3xl font-black tabular-nums text-red-500 drop-shadow-[0_0_14px_rgba(239,68,68,0.75)] sm:text-4xl">
                      {numericScore}
                    </span>
                    <span className="font-mono text-sm font-extrabold text-red-300/80">/ 100</span>
                  </>
                ) : (
                  <span className="font-mono text-xl font-black uppercase text-red-500">
                    KRİTİK!
                  </span>
                )}
              </div>
            </div>

            {numericScore !== null && (
              <div className="mt-3">
                <progress
                  value={numericScore}
                  max={100}
                  aria-label={`${metricTitle} kritik puanı`}
                  aria-valuetext={`100 üzerinden ${numericScore}`}
                  className="sr-only"
                />
                <div
                  aria-hidden="true"
                  className="relative h-3.5 w-full overflow-hidden rounded-full border border-red-500/35 bg-red-950/90"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-red-800 via-red-600 to-red-400 shadow-[0_0_16px_rgba(239,68,68,0.85)]"
                    style={{ width: `${Math.max(5, numericScore)}%` }}
                  />
                  <div
                    className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white/60"
                    style={{ left: "80%" }}
                  />
                </div>
                <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] font-bold">
                  <span className="text-red-400">! Kritik Kayıp Bölgesi ({numericScore}/100)</span>
                  <span className="text-neutral-300">Güvenli Hedef Eşiği: 80+</span>
                </div>
              </div>
            )}
          </div>

          {/* Urgent Turkish Warning Description */}
          <p
            id={descId}
            className="mt-3.5 text-xs font-medium leading-relaxed text-red-100/95 sm:text-sm"
          >
            {urgentDescription}
          </p>

          {/* Concrete Site Proof — Crimson Warning Box */}
          <div className="mt-3.5 space-y-2.5 rounded-2xl border border-l-4 border-red-500/45 border-l-red-500 bg-red-950/45 p-3.5">
            {primaryFinding ? (
              <div>
                <span className="font-mono text-[10px] font-black uppercase tracking-wider text-red-300">
                  ! SİTENİZDEN SOMUT KANIT • KRİTİK BULGU:
                </span>
                <p className="mt-0.5 text-xs font-extrabold text-white sm:text-sm">
                  {primaryFinding.title}
                </p>
                {primaryFinding.detail && (
                  <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-red-100/85">
                    {primaryFinding.detail}
                  </p>
                )}
              </div>
            ) : (
              <div>
                <span className="font-mono text-[10px] font-black uppercase tracking-wider text-red-300">
                  ! KRİTİK ANALİZ UYARISI:
                </span>
                <p className="mt-0.5 text-xs font-bold text-red-100/90">
                  {displayDomain} üzerinde {metricTitle} kategorisinde acil teknik iyileştirme
                  gerektiren performans darboğazı tespit edildi!
                </p>
              </div>
            )}

            {primaryRecommendation && (
              <div className="border-t border-red-500/25 pt-2">
                <span className="font-mono text-[10px] font-black uppercase tracking-wider text-rose-300">
                  ! ÖNCELİKLİ MÜDAHALE ADIMI:
                </span>
                <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-relaxed text-red-100/90">
                  <strong className="font-extrabold text-white">
                    {primaryRecommendation.title}:
                  </strong>{" "}
                  {primaryRecommendation.detail}
                </p>
              </div>
            )}
          </div>

          {/* Primary Action Area — CTA IS THE ONLY GREEN TONE IN THE ENTIRE MODAL */}
          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={SITE_CONFIG.getPhoneUrl()}
              onClick={() => trackPhoneClick("report_lowest_metric_popup")}
              data-testid="report-lowest-metric-cta"
              className="group flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-emerald-300/60 bg-emerald-500 px-5 py-3.5 text-center text-sm font-black tracking-tight text-neutral-950 shadow-[0_0_35px_rgba(16,185,129,0.5)] transition-all hover:bg-emerald-400 hover:shadow-[0_0_48px_rgba(16,185,129,0.7)] active:scale-[0.99] sm:px-6 sm:text-base"
            >
              <Phone
                className="h-5 w-5 shrink-0 stroke-[2.5] text-neutral-950"
                aria-hidden="true"
              />
              <span>Hemen düzelmesi için bizimle iletişime geçin: {SITE_CONFIG.phone}</span>
            </a>

            <button
              type="button"
              onClick={handleCloseButton}
              data-testid="report-lowest-metric-dismiss"
              className="flex min-h-[40px] w-full cursor-pointer items-center justify-center rounded-xl border border-red-500/25 bg-red-950/35 px-4 py-2 text-xs font-bold text-red-200/80 transition-colors hover:border-red-500/50 hover:bg-red-950/60 hover:text-white"
            >
              Riskleri Göze Al ve Raporu İncele
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
};
