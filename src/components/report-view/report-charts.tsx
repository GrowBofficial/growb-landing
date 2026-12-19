"use client";

import React from "react";
import { BarChart3, Gauge, Layers, Radar as RadarIcon, TrendingUp } from "lucide-react";
import { type ReportSection, getSectionTitleTr, getStatusLabelTr } from "@/lib/growb-report-types";

export interface ScoredSectionItem {
  id: string;
  title: string;
  shortTitle: string;
  score: number;
  status: string;
  findingsCount: number;
  recommendationsCount: number;
}

export function clampScore(score: number): number {
  if (!Number.isFinite(score)) return 0;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function getScorePalette(score: number): {
  stroke: string;
  glow: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  gradeTr: string;
} {
  if (score >= 85) {
    return {
      stroke: "#10B981",
      glow: "rgba(16, 185, 129, 0.35)",
      badgeBg: "bg-emerald-500/15",
      badgeText: "text-emerald-300",
      badgeBorder: "border-emerald-500/35",
      gradeTr: "Mükemmel Seviye",
    };
  }
  if (score >= 70) {
    return {
      stroke: "#FFC300",
      glow: "rgba(255, 195, 0, 0.35)",
      badgeBg: "bg-[#FFC300]/15",
      badgeText: "text-[#FFC300]",
      badgeBorder: "border-[#FFC300]/35",
      gradeTr: "İyi — Geliştirilebilir",
    };
  }
  if (score >= 50) {
    return {
      stroke: "#F97316",
      glow: "rgba(249, 115, 22, 0.35)",
      badgeBg: "bg-orange-500/15",
      badgeText: "text-orange-300",
      badgeBorder: "border-orange-500/35",
      gradeTr: "Orta — İyileştirme Gerekli",
    };
  }
  return {
    stroke: "#EF4444",
    glow: "rgba(239, 68, 68, 0.35)",
    badgeBg: "bg-rose-500/15",
    badgeText: "text-rose-300",
    badgeBorder: "border-rose-500/35",
    gradeTr: "Kritik — Öncelikli Müdahale",
  };
}

function getShortSectionTitle(id: string, fullTitle: string): string {
  switch (id) {
    case "performance":
      return "Performans";
    case "search":
      return "SEO";
    case "accessibility":
      return "Erişilebilirlik";
    case "trust":
      return "Güven";
    case "overview":
      return "Genel";
    case "next-steps":
      return "Adımlar";
    default:
      return fullTitle.length > 16 ? `${fullTitle.slice(0, 15)}…` : fullTitle;
  }
}

export function extractScoredSections(sections: ReportSection[]): ScoredSectionItem[] {
  return sections
    .filter((s): s is ReportSection & { score: number } => typeof s.score === "number")
    .map((s) => {
      const fullTitle = getSectionTitleTr(s.id);
      return {
        id: s.id,
        title: fullTitle,
        shortTitle: getShortSectionTitle(s.id, fullTitle),
        score: clampScore(s.score),
        status: s.status,
        findingsCount: Array.isArray(s.findings) ? s.findings.length : 0,
        recommendationsCount: Array.isArray(s.recommendations) ? s.recommendations.length : 0,
      };
    });
}

/* -------------------------------------------------------------------------- */
/* 1. Individual Circular Score Ring (used on section headers too)            */
/* -------------------------------------------------------------------------- */
export const SectionScoreRing: React.FC<{
  score: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}> = ({ score, size = 64, strokeWidth = 6, label }) => {
  const safeScore = clampScore(score);
  const palette = getScorePalette(safeScore);
  const center = size / 2;
  const radius = center - strokeWidth - 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - safeScore / 100);

  return (
    <div
      className="relative inline-flex shrink-0 items-center justify-center"
      style={{ width: size, height: size }}
    >
      <progress
        value={safeScore}
        max={100}
        aria-label={label ? `${label} puanı` : "Kategori puanı"}
        aria-valuetext={`100 üzerinden ${safeScore}`}
        className="sr-only"
      />
      <svg
        aria-hidden="true"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="block -rotate-90"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={palette.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span
        aria-hidden="true"
        className="absolute font-mono text-sm font-black tabular-nums text-white"
      >
        {safeScore}
      </span>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. Overall Performance Radial Arc Gauge                                    */
/* -------------------------------------------------------------------------- */
export const OverallPerformanceGauge: React.FC<{
  sections: ReportSection[];
}> = ({ sections }) => {
  const scored = extractScoredSections(sections);
  const hasScores = scored.length > 0;
  const averageScore = hasScores
    ? clampScore(scored.reduce((sum, item) => sum + item.score, 0) / scored.length)
    : 0;

  const palette = getScorePalette(averageScore);
  const bestSection = hasScores ? [...scored].sort((a, b) => b.score - a.score)[0] : null;
  const weakestSection = hasScores ? [...scored].sort((a, b) => a.score - b.score)[0] : null;

  // 260-degree radial gauge geometry
  const size = 240;
  const cx = 120;
  const cy = 124;
  const r = 88;
  const totalAngleDeg = 260;
  const startAngleDeg = 140; // bottom-left to bottom-right clockwise
  const circumference = 2 * Math.PI * r;
  const arcLength = (totalAngleDeg / 360) * circumference;
  const filledLength = hasScores ? (averageScore / 100) * arcLength : arcLength;

  return (
    <figure
      data-testid="chart-overall-gauge"
      className="border-white/12 flex h-full flex-col justify-between rounded-3xl border bg-[#141414] p-6 shadow-xl"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#FFC300]/30 bg-[#FFC300]/10 text-[#FFC300]">
            <Gauge className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-black text-white">Genel Performans Skoru</h2>
            <p className="text-xs text-neutral-400">
              Puanlanan {scored.length} ana kategorinin ağırlıksız ortalaması
            </p>
          </div>
        </div>
      </div>

      <div className="my-4 flex flex-col items-center justify-center">
        <div className="relative flex items-center justify-center">
          <svg
            role="img"
            aria-label={
              hasScores
                ? `Genel performans skoru: 100 üzerinden ${averageScore} (${palette.gradeTr})`
                : "Nitel performans analizi özeti"
            }
            width={size}
            height={208}
            viewBox="0 0 240 208"
            className="block overflow-visible"
          >
            <title>
              {hasScores ? `Genel Performans Skoru: ${averageScore}/100` : "Genel Performans Özeti"}
            </title>
            <defs>
              <linearGradient id="growbGaugeGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFA000" />
                <stop offset="55%" stopColor="#FFC300" />
                <stop offset="100%" stopColor={palette.stroke} />
              </linearGradient>
            </defs>

            {/* Decorative outer tick dots */}
            {Array.from({ length: 11 }).map((_, idx) => {
              const deg = startAngleDeg + (idx / 10) * totalAngleDeg;
              const rad = (deg * Math.PI) / 180;
              const tx = cx + (r + 16) * Math.cos(rad);
              const ty = cy + (r + 16) * Math.sin(rad);
              return (
                <circle
                  key={idx}
                  cx={tx}
                  cy={ty}
                  r={idx % 5 === 0 ? 2.6 : 1.5}
                  fill={
                    hasScores && idx * 10 <= averageScore ? "#FFC300" : "rgba(255,255,255,0.22)"
                  }
                />
              );
            })}

            {/* Background Track Arc */}
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth={16}
              strokeLinecap="round"
              strokeDasharray={`${arcLength} ${circumference}`}
              transform={`rotate(${startAngleDeg} ${cx} ${cy})`}
            />

            {/* Active Value Arc */}
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke="url(#growbGaugeGrad)"
              strokeWidth={16}
              strokeLinecap="round"
              strokeDasharray={`${Math.max(4, filledLength)} ${circumference}`}
              transform={`rotate(${startAngleDeg} ${cx} ${cy})`}
            />
          </svg>

          {/* Center Numeric Readout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-3"
          >
            {hasScores ? (
              <>
                <span className="font-mono text-5xl font-black tabular-nums tracking-tighter text-white">
                  {averageScore}
                </span>
                <span className="mt-0.5 font-mono text-xs font-bold text-neutral-400">
                  / 100 PUAN
                </span>
              </>
            ) : (
              <span className="font-sans text-lg font-black text-[#FFC300]">Detaylı Rapor</span>
            )}
          </div>
        </div>

        {hasScores && (
          <span
            className={`mt-1 inline-flex items-center gap-1.5 rounded-full border px-4 py-1 text-xs font-extrabold ${palette.badgeBg} ${palette.badgeText} ${palette.badgeBorder}`}
          >
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{palette.gradeTr}</span>
          </span>
        )}
      </div>

      {/* Bottom Mini Highlights */}
      {bestSection && weakestSection && (
        <figcaption className="grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 text-xs">
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.06] p-3">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              En Güçlü Alan
            </span>
            <span className="mt-0.5 block truncate font-bold text-white">
              {bestSection.shortTitle} ({bestSection.score})
            </span>
          </div>
          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-3">
            <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Öncelikli Fırsat
            </span>
            <span className="mt-0.5 block truncate font-bold text-white">
              {weakestSection.shortTitle} ({weakestSection.score})
            </span>
          </div>
        </figcaption>
      )}
    </figure>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. Multi-Axis Radar / Spider Chart                                         */
/* -------------------------------------------------------------------------- */
export const MultiAxisRadarChart: React.FC<{
  sections: ReportSection[];
}> = ({ sections }) => {
  const scored = extractScoredSections(sections);

  // Build radar axes (if fewer than 3 scored sections exist, pad display axes gracefully or show geometric points)
  const axes = scored;
  const count = axes.length;
  const cx = 170;
  const cy = 140;
  const maxR = 86;
  const rings = [25, 50, 75, 100];

  const getPoint = (index: number, valuePercent: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / Math.max(1, count);
    const radius = (valuePercent / 100) * maxR;
    return {
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
      angle,
    };
  };

  const dataPolygonPoints =
    count >= 3
      ? axes
          .map((item, idx) => {
            const pt = getPoint(idx, Math.max(8, item.score));
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          })
          .join(" ")
      : "";

  return (
    <figure
      data-testid="chart-radar"
      className="border-white/12 flex h-full flex-col justify-between rounded-3xl border bg-[#141414] p-6 shadow-xl"
    >
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
          <RadarIcon className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base font-black text-white">Çok Eksenli Yetkinlik Radarı</h2>
          <p className="text-xs text-neutral-400">
            Teknik ve kullanıcı deneyimi dengesinin çokgen haritası
          </p>
        </div>
      </div>

      {count >= 3 ? (
        <div className="my-2 flex items-center justify-center">
          <svg
            role="img"
            aria-label={`Kategori yetkinlik radarı: ${axes
              .map((a) => `${a.title} ${a.score}`)
              .join(", ")}`}
            width={340}
            height={280}
            viewBox="0 0 340 280"
            className="block max-w-full overflow-visible"
          >
            <title>Çok Eksenli Kategori Yetkinlik Radarı</title>

            {/* Concentric Grid Polygons */}
            {rings.map((ringVal) => {
              const pts = axes
                .map((_, idx) => {
                  const pt = getPoint(idx, ringVal);
                  return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
                })
                .join(" ");
              return (
                <polygon
                  key={ringVal}
                  points={pts}
                  fill="none"
                  stroke={
                    ringVal === 100 ? "rgba(255, 255, 255, 0.22)" : "rgba(255, 255, 255, 0.09)"
                  }
                  strokeWidth={1}
                  strokeDasharray={ringVal === 100 ? undefined : "3 3"}
                />
              );
            })}

            {/* Axis Spokes */}
            {axes.map((axis, idx) => {
              const outer = getPoint(idx, 100);
              return (
                <line
                  key={axis.id}
                  x1={cx}
                  y1={cy}
                  x2={outer.x}
                  y2={outer.y}
                  stroke="rgba(255, 255, 255, 0.14)"
                  strokeWidth={1}
                />
              );
            })}

            {/* Filled Data Polygon */}
            <polygon
              points={dataPolygonPoints}
              fill="rgba(255, 195, 0, 0.24)"
              stroke="#FFC300"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />

            {/* Vertex Dots & Perimeter Labels */}
            {axes.map((axis, idx) => {
              const dataPt = getPoint(idx, Math.max(8, axis.score));
              const labelPt = getPoint(idx, 127);
              const cos = Math.cos(labelPt.angle);
              const textAnchor = cos > 0.28 ? "start" : cos < -0.28 ? "end" : "middle";
              const palette = getScorePalette(axis.score);

              return (
                <g key={axis.id}>
                  <circle
                    cx={dataPt.x}
                    cy={dataPt.y}
                    r={5}
                    fill={palette.stroke}
                    stroke="#0A0A0A"
                    strokeWidth={2}
                  />
                  <text
                    x={labelPt.x}
                    y={labelPt.y - 4}
                    textAnchor={textAnchor}
                    fill="#FFFDF5"
                    fontSize="11.5"
                    fontWeight="700"
                  >
                    {axis.shortTitle}
                  </text>
                  <text
                    x={labelPt.x}
                    y={labelPt.y + 11}
                    textAnchor={textAnchor}
                    fill={palette.stroke}
                    fontSize="11"
                    fontWeight="800"
                  >
                    {axis.score}/100
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="my-6 flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-center">
          {axes.map((axis) => (
            <div
              key={axis.id}
              className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/30 px-4 py-2.5"
            >
              <span className="text-sm font-bold text-white">{axis.title}</span>
              <span className="font-mono text-sm font-black text-[#FFC300]">
                {axis.score} / 100
              </span>
            </div>
          ))}
          {axes.length === 0 && (
            <p className="text-xs text-neutral-400">
              Bu raporda sayısal puanlı alt kategori bulunmuyor.
            </p>
          )}
        </div>
      )}

      {/* Accessible Screen-Reader Summary & Legend */}
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-neutral-400">
        <span>Dış çember: 100 tam puan hedefi</span>
        <span className="inline-flex items-center gap-1.5 font-bold text-[#FFC300]">
          <span aria-hidden="true" className="inline-block h-2.5 w-2.5 rounded-full bg-[#FFC300]" />
          Mevcut Site Profili
        </span>
      </figcaption>
    </figure>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. Category Score Comparison Bar Chart                                     */
/* -------------------------------------------------------------------------- */
export const CategoryScoreBarChart: React.FC<{
  sections: ReportSection[];
}> = ({ sections }) => {
  const scored = extractScoredSections(sections);

  if (scored.length === 0) {
    return null;
  }

  return (
    <figure
      data-testid="chart-category-bars"
      className="border-white/12 flex h-full flex-col justify-between rounded-3xl border bg-[#141414] p-6 shadow-xl"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <BarChart3 className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-black text-white">Kategori Bazlı Puan Karşılaştırması</h2>
            <p className="text-xs text-neutral-400">
              Her bir kriterin 100 puanlık sektör referansına göre konumu
            </p>
          </div>
        </div>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] font-bold text-neutral-300">
          Hedef Eşik: 80+
        </span>
      </div>

      <div className="space-y-4">
        {scored.map((item) => {
          const palette = getScorePalette(item.score);
          const statusMeta = getStatusLabelTr(item.status);

          return (
            <div key={item.id} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-sm font-bold text-white">{item.title}</span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold ${palette.badgeBg} ${palette.badgeText} ${palette.badgeBorder}`}
                  >
                    {statusMeta.label}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-sm font-black tabular-nums text-white">
                  {item.score}
                  <span className="text-xs font-normal text-neutral-500">/100</span>
                </span>
              </div>

              <progress
                value={item.score}
                max={100}
                aria-label={`${item.title} skoru`}
                aria-valuetext={`100 üzerinden ${item.score} (${statusMeta.label})`}
                className="sr-only"
              />

              {/* Crisp Visual Bar + 80 Benchmark Marker */}
              <div
                aria-hidden="true"
                className="relative h-3.5 w-full overflow-hidden rounded-full bg-white/[0.08]"
              >
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${Math.max(4, item.score)}%`,
                    background: `linear-gradient(90deg, #FFC300 0%, ${palette.stroke} 100%)`,
                  }}
                />
                {/* 80-point target line */}
                <div
                  className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-white/40"
                  style={{ left: "80%" }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <figcaption className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-neutral-400">
        <span>0 — Kritik</span>
        <span>50 — Orta</span>
        <span className="font-bold text-emerald-400">80+ — İdeal Hedef</span>
      </figcaption>
    </figure>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. Insights Breakdown Chart (Findings vs Recommendations Donut + Bars)     */
/* -------------------------------------------------------------------------- */
export const InsightsBreakdownChart: React.FC<{
  sections: ReportSection[];
}> = ({ sections }) => {
  const rows = sections.map((section) => ({
    id: section.id,
    title: getSectionTitleTr(section.id),
    findings: Array.isArray(section.findings) ? section.findings.length : 0,
    recommendations: Array.isArray(section.recommendations) ? section.recommendations.length : 0,
  }));

  const totalFindings = rows.reduce((acc, r) => acc + r.findings, 0);
  const totalRecommendations = rows.reduce((acc, r) => acc + r.recommendations, 0);
  const grandTotal = Math.max(1, totalFindings + totalRecommendations);
  const maxRowTotal = Math.max(1, ...rows.map((r) => r.findings + r.recommendations));

  // SVG Donut calculation
  const donutSize = 112;
  const r = 42;
  const c = 2 * Math.PI * r;
  const findingsLen = (totalFindings / grandTotal) * c;
  const recsLen = (totalRecommendations / grandTotal) * c;

  return (
    <figure
      data-testid="chart-insights-breakdown"
      className="border-white/12 flex h-full flex-col justify-between rounded-3xl border bg-[#141414] p-6 shadow-xl"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base font-black text-white">Bulgu &amp; Aksiyon Dağılım Grafiği</h2>
          <p className="text-xs text-neutral-400">
            Bölümlere göre tespit edilen bulgular ve iyileştirme önerileri
          </p>
        </div>
      </div>

      {/* Top Donut Summary Row */}
      <div className="mb-5 flex flex-wrap items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <div className="relative flex shrink-0 items-center justify-center">
          <svg
            role="img"
            aria-label={`Toplam ${totalFindings} tespit edilen bulgu ve ${totalRecommendations} iyileştirme önerisi`}
            width={donutSize}
            height={donutSize}
            viewBox="0 0 112 112"
            className="block -rotate-90"
          >
            <title>Bulgu ve Öneri Dağılım Halkası</title>
            <circle
              cx={56}
              cy={56}
              r={r}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={13}
            />
            {totalFindings > 0 && (
              <circle
                cx={56}
                cy={56}
                r={r}
                fill="none"
                stroke="#38BDF8"
                strokeWidth={13}
                strokeDasharray={`${findingsLen} ${c}`}
                strokeDashoffset={0}
              />
            )}
            {totalRecommendations > 0 && (
              <circle
                cx={56}
                cy={56}
                r={r}
                fill="none"
                stroke="#FFC300"
                strokeWidth={13}
                strokeDasharray={`${recsLen} ${c}`}
                strokeDashoffset={-findingsLen}
              />
            )}
          </svg>
          <div
            aria-hidden="true"
            className="absolute flex flex-col items-center justify-center text-center"
          >
            <span className="font-mono text-xl font-black tabular-nums text-white">
              {totalFindings + totalRecommendations}
            </span>
            <span className="text-[10px] font-bold uppercase text-neutral-400">Not</span>
          </div>
        </div>

        <div className="grid min-w-0 flex-1 grid-cols-2 gap-3">
          <div className="rounded-xl border border-sky-400/25 bg-sky-400/10 p-3">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-sky-300">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              Tespit &amp; Bulgu
            </span>
            <span className="mt-1 block font-mono text-2xl font-black tabular-nums text-white">
              {totalFindings}
            </span>
          </div>
          <div className="rounded-xl border border-[#FFC300]/30 bg-[#FFC300]/10 p-3">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#FFC300]">
              <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#FFC300]" />
              İyileştirme Önerisi
            </span>
            <span className="mt-1 block font-mono text-2xl font-black tabular-nums text-white">
              {totalRecommendations}
            </span>
          </div>
        </div>
      </div>

      {/* Per-Section Stacked Horizontal Breakdown Bars */}
      <div className="space-y-3">
        {rows.map((row) => {
          const findingsWidth = (row.findings / maxRowTotal) * 100;
          const recsWidth = (row.recommendations / maxRowTotal) * 100;

          return (
            <div key={row.id} className="space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate font-bold text-neutral-200">{row.title}</span>
                <span className="shrink-0 font-mono text-[11px] text-neutral-400">
                  <strong className="text-sky-300">{row.findings}</strong> bulgu
                  {" • "}
                  <strong className="text-[#FFC300]">{row.recommendations}</strong> öneri
                </span>
              </div>
              <div
                aria-hidden="true"
                className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
              >
                {row.findings > 0 && (
                  <div
                    className="h-full bg-sky-400"
                    style={{ width: `${Math.max(5, findingsWidth)}%` }}
                  />
                )}
                {row.recommendations > 0 && (
                  <div
                    className="h-full bg-[#FFC300]"
                    style={{ width: `${Math.max(5, recsWidth)}%` }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <figcaption className="mt-5 border-t border-white/10 pt-3 text-xs text-neutral-400">
        Her çubuk ilgili kategorideki tespit ve aksiyon kartı yoğunluğunu gösterir.
      </figcaption>
    </figure>
  );
};
