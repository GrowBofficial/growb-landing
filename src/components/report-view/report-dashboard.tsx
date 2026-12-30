"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  ExternalLink,
  Globe,
  Lightbulb,
  MessageSquare,
  RefreshCw,
  SearchCheck,
  Sparkles,
} from "lucide-react";
import type { ClientReportDocument } from "@/lib/growb-report-types";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  CategoryScoreBarChart,
  InsightsBreakdownChart,
  MultiAxisRadarChart,
  OverallPerformanceGauge,
  clampScore,
  extractScoredSections,
} from "./report-charts";
import { ReportScreenshotCard } from "./report-screenshot-card";
import { ReportPostitCards } from "./report-postit-cards";
import { ReportPdfButton } from "./report-pdf-button";
import { ReportLowestMetricModal } from "./report-lowest-metric-modal";

export interface ReportDashboardProps {
  report: ClientReportDocument;
  url?: string;
  domain?: string;
  reportDate?: string;
  variant?: "public" | "panel";
}

function formatReportDateTr(rawDate?: string): string {
  if (!rawDate) {
    return new Intl.DateTimeFormat("tr-TR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date());
  }
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return rawDate;
  }
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function deriveDomain(url?: string, domain?: string): string {
  if (domain && domain.trim()) return domain.trim();
  if (!url) return "Web Siteniz";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export const ReportDashboard: React.FC<ReportDashboardProps> = ({
  report,
  url,
  domain,
  reportDate,
  variant = "public",
}) => {
  const isPanel = variant === "panel";
  const hasInitialScreenshot = Boolean(report.screenshotUrl && report.screenshotUrl.trim());
  const [showScreenshotCol, setShowScreenshotCol] = useState(hasInitialScreenshot);

  useEffect(() => {
    setShowScreenshotCol(Boolean(report.screenshotUrl && report.screenshotUrl.trim()));
  }, [report.screenshotUrl]);

  const displayDomain = deriveDomain(url, domain);
  const formattedDate = formatReportDateTr(reportDate);

  const sections = Array.isArray(report.sections) ? report.sections : [];
  const scoredSections = extractScoredSections(sections);
  const overallAverage =
    scoredSections.length > 0
      ? clampScore(scoredSections.reduce((acc, s) => acc + s.score, 0) / scoredSections.length)
      : null;

  const totalFindings = sections.reduce(
    (sum, s) => sum + (Array.isArray(s.findings) ? s.findings.length : 0),
    0
  );
  const totalRecommendations = sections.reduce(
    (sum, s) => sum + (Array.isArray(s.recommendations) ? s.recommendations.length : 0),
    0
  );

  return (
    <>
      {/* Automatic Lowest-Metric Hellish Red Warning Popup (public view only, outside PDF capture root) */}
      {!isPanel && <ReportLowestMetricModal sections={sections} domain={displayDomain} />}

      {/* "PDF'ye Dönüştür" Direct Download Button */}
      <ReportPdfButton
        targetId="growb-report-capture-root"
        domain={displayDomain}
        placement={isPanel ? "inline" : "fixed"}
      />

      {/* Capture Root for Razor-Sharp Direct PDF Generation */}
      <div
        id="growb-report-capture-root"
        data-testid="report-dashboard"
        className={`mx-auto w-full max-w-7xl bg-[#0A0A0A] px-4 sm:px-6 lg:px-8 ${
          isPanel ? "pb-8 pt-3" : "pb-16 pt-4"
        }`}
      >
        {/* Executive Report Banner */}
        <div className="relative overflow-hidden rounded-[2rem] border border-[#FFC300]/30 bg-gradient-to-br from-[#191507] via-[#121212] to-[#0E0E0E] p-6 shadow-2xl sm:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="min-w-0 flex-1">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#FFC300]/35 bg-[#FFC300]/15 px-3.5 py-1 font-mono text-xs font-extrabold text-[#FFC300]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GROWB DİJİTAL • WEB PERFORMANS ANALİZ RAPORU</span>
              </div>

              <h1 className="mt-3 break-words font-sans text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {displayDomain}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-neutral-300 sm:text-sm">
                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex max-w-full items-center gap-1.5 truncate rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-neutral-200 transition-colors hover:border-[#FFC300]/40 hover:text-[#FFC300]"
                  >
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#FFC300]" aria-hidden="true" />
                    <span className="truncate">{url}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 opacity-70" aria-hidden="true" />
                  </a>
                )}

                <span className="inline-flex items-center gap-1.5 font-medium text-neutral-400">
                  <Calendar className="h-3.5 w-3.5 text-[#FFC300]" aria-hidden="true" />
                  <span>Rapor Tarihi: {formattedDate}</span>
                </span>
              </div>
            </div>

            {/* KPI Quick Summary Strip */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:w-auto">
              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Genel Skor
                </span>
                <span className="mt-0.5 block font-mono text-2xl font-black tabular-nums text-[#FFC300]">
                  {overallAverage !== null ? `${overallAverage}/100` : "Detaylı"}
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-center">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                  Kategori
                </span>
                <span className="mt-0.5 block font-mono text-2xl font-black tabular-nums text-white">
                  {sections.length}
                </span>
              </div>

              <div className="rounded-2xl border border-sky-400/20 bg-sky-400/[0.06] px-4 py-3 text-center">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  Tespitler
                </span>
                <span className="mt-0.5 block font-mono text-2xl font-black tabular-nums text-white">
                  {totalFindings}
                </span>
              </div>

              <div className="rounded-2xl border border-[#FFC300]/25 bg-[#FFC300]/[0.07] px-4 py-3 text-center">
                <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFC300]">
                  Öneriler
                </span>
                <span className="mt-0.5 block font-mono text-2xl font-black tabular-nums text-white">
                  {totalRecommendations}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual Graphs Showcase Row 1: Overall Gauge + Radar Chart (+ Conditional Mobile Screenshot) */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className={showScreenshotCol ? "lg:col-span-4" : "lg:col-span-5"}>
            <OverallPerformanceGauge sections={sections} />
          </div>

          <div className={showScreenshotCol ? "lg:col-span-4" : "lg:col-span-7"}>
            <MultiAxisRadarChart sections={sections} />
          </div>

          {showScreenshotCol && (
            <div className="lg:col-span-4">
              <ReportScreenshotCard
                report={report}
                domain={displayDomain}
                onLoadError={() => setShowScreenshotCol(false)}
              />
            </div>
          )}
        </div>

        {/* Visual Graphs Showcase Row 2: Category Comparison Bars + Insights Breakdown Donut/Bars */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {scoredSections.length > 0 && (
            <div className="lg:col-span-6">
              <CategoryScoreBarChart sections={sections} />
            </div>
          )}

          <div className={scoredSections.length > 0 ? "lg:col-span-6" : "lg:col-span-12"}>
            <InsightsBreakdownChart sections={sections} />
          </div>
        </div>

        {/* Tactile Post-it Boards Header */}
        <div className="mb-6 mt-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FFC300]">
              DETAYLI İNCELEME NOTLARI
            </p>
            <h2 className="mt-1 font-sans text-2xl font-black tracking-tight text-white sm:text-3xl">
              Tespitler &amp; Aksiyon Önerileri Panosu
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-300/30 bg-[#E0F2FE] px-3 py-1.5 text-[#0F172A]">
              <SearchCheck className="h-3.5 w-3.5 text-sky-700" aria-hidden="true" />
              <span>Mavi Notlar: Mevcut Tespitler</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-yellow-400/50 bg-[#FEF08A] px-3 py-1.5 text-[#171717]">
              <Lightbulb className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
              <span>Sarı Notlar: Aksiyon Önerileri</span>
            </span>
          </div>
        </div>

        {/* Dynamic Sections & Post-it Sticky Cards */}
        <ReportPostitCards sections={sections} />

        {/* Bottom Agency Action Card (public view only — hidden in bare panel iframe) */}
        {!isPanel && (
          <div className="mt-12 overflow-hidden rounded-[2rem] border border-[#FFC300]/30 bg-gradient-to-r from-[#171307] via-[#121212] to-[#171307] p-6 shadow-2xl sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FFC300]">
                  GROWB DİJİTAL BÜYÜME EKİBİ
                </span>
                <h2 className="mt-2 font-sans text-2xl font-black tracking-tight text-white sm:text-3xl">
                  Bu Aksiyon Önerilerini Siteniz İçin Biz Uygulayalım
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  Sayfa hızı optimizasyonundan teknik SEO altyapısına, dönüşüm odaklı arayüz
                  yenilemesinden Google &amp; Meta performans reklamlarına kadar tüm süreci anahtar
                  teslim yönetiyoruz.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.getWhatsappUrl(
                    `Merhaba GrowB Dijital, ${displayDomain} sitemin performans raporunu inceledim. İyileştirme süreci hakkında görüşmek istiyorum.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFC300] px-6 py-3.5 text-sm font-black text-[#0A0A0A] shadow-lg transition-all hover:bg-[#FFA000]"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Uzmanla Raporu Değerlendir</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                </a>

                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#FFC300]/40 hover:text-[#FFC300]"
                >
                  <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  <span>Başka Site Analiz Et</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
