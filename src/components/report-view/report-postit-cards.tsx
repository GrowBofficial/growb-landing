"use client";

import React from "react";
import { CheckSquare, Compass, Lightbulb, Pin, SearchCheck, Sparkles } from "lucide-react";
import {
  type ReportNote,
  type ReportSection,
  getSectionTitleTr,
  getStatusLabelTr,
} from "@/lib/growb-report-types";
import { SectionScoreRing } from "./report-charts";

export interface ReportPostitCardsProps {
  sections: ReportSection[];
}

function getStatusBadgeClasses(tone: "good" | "warning" | "poor" | "info"): string {
  switch (tone) {
    case "good":
      return "border-emerald-500/35 bg-emerald-500/15 text-emerald-300";
    case "warning":
      return "border-amber-500/35 bg-amber-500/15 text-amber-300";
    case "poor":
      return "border-rose-500/35 bg-rose-500/15 text-rose-300";
    case "info":
    default:
      return "border-sky-400/35 bg-sky-400/15 text-sky-300";
  }
}

const ROTATION_CLASSES = [
  "sm:-rotate-[0.9deg]",
  "sm:rotate-[0.8deg]",
  "sm:-rotate-[0.5deg]",
  "sm:rotate-[1.1deg]",
] as const;

interface StickyNoteCardProps {
  note: ReportNote;
  variant: "finding" | "recommendation";
  index: number;
  isRoadmap?: boolean;
}

const StickyNoteCard: React.FC<StickyNoteCardProps> = ({
  note,
  variant,
  index,
  isRoadmap = false,
}) => {
  const rotationClass = ROTATION_CLASSES[index % ROTATION_CLASSES.length];

  const isRecommendation = variant === "recommendation";

  // Authentic tactile sticky-note paper palettes with ultra-crisp dark charcoal ink
  const paperStyle = isRecommendation
    ? "border-[#EAB308]/50 bg-[#FEF08A] text-[#171717] shadow-[0_14px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.65)]"
    : "border-[#7DD3FC]/55 bg-[#E0F2FE] text-[#0F172A] shadow-[0_14px_30px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.75)]";

  const tapeStyle = isRecommendation
    ? "bg-[#F59E0B]/45 border-[#B45309]/25"
    : "bg-[#38BDF8]/40 border-[#0369A1]/20";

  const tagStyle = isRecommendation
    ? "bg-[#171717]/10 text-[#713F12]"
    : "bg-[#0F172A]/10 text-[#0C4A6E]";

  const cornerFoldColor = isRecommendation ? "#FACC15" : "#BAE6FD";

  return (
    <article
      data-testid={`postit-${variant}`}
      data-postit-card="true"
      className={`group relative flex flex-col justify-between rounded-xl border p-5 pt-6 transition-transform duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:rotate-0 ${paperStyle} ${rotationClass}`}
    >
      {/* Top Masking Tape / Pin Accent */}
      <div
        aria-hidden="true"
        className={`absolute -top-2.5 left-1/2 flex h-5 w-20 -translate-x-1/2 items-center justify-center rounded-sm border backdrop-blur-sm ${tapeStyle}`}
      >
        <span className="h-2 w-2 rounded-full bg-black/25" />
      </div>

      <div>
        {/* Note Category & Sequence Header */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-extrabold uppercase tracking-wide ${tagStyle}`}
          >
            {isRecommendation ? (
              <>
                <Lightbulb className="h-3 w-3" aria-hidden="true" />
                <span>
                  {isRoadmap ? `Adım ${String(index + 1).padStart(2, "0")}` : `Öneri #${index + 1}`}
                </span>
              </>
            ) : (
              <>
                <Pin className="h-3 w-3" aria-hidden="true" />
                <span>Tespit #{index + 1}</span>
              </>
            )}
          </span>
        </div>

        {/* Bold Post-it Title */}
        <h4 className="font-sans text-base font-black leading-snug tracking-tight text-[#0A0A0A]">
          {note.title}
        </h4>

        {/* Detailed Turkish Explanation */}
        <p className="mt-2 font-sans text-sm font-medium leading-relaxed text-[#1E293B]">
          {note.detail}
        </p>
      </div>

      {/* Subtle Paper Dog-Ear Crease in Bottom-Right */}
      <div aria-hidden="true" className="pointer-events-none mt-4 flex items-center justify-end">
        <span
          className="inline-block h-3.5 w-3.5 rounded-tl-md shadow-sm"
          style={{
            background: `linear-gradient(135deg, ${cornerFoldColor} 50%, rgba(0,0,0,0.16) 50%)`,
          }}
        />
      </div>
    </article>
  );
};

export const ReportPostitCards: React.FC<ReportPostitCardsProps> = ({ sections }) => {
  return (
    <div className="space-y-8" data-testid="report-postit-sections">
      {sections.map((section) => {
        const titleTr = getSectionTitleTr(section.id);
        const statusMeta = getStatusLabelTr(section.status);
        const statusClasses = getStatusBadgeClasses(statusMeta.tone);
        const findings = Array.isArray(section.findings) ? section.findings : [];
        const recommendations = Array.isArray(section.recommendations)
          ? section.recommendations
          : [];
        const isNarrative = section.score === null;
        const isNextSteps = section.id === "next-steps";

        return (
          <section
            key={section.id}
            data-testid={`report-section-${section.id}`}
            aria-labelledby={`section-heading-${section.id}`}
            className={`relative overflow-hidden rounded-[2rem] border p-6 shadow-2xl sm:p-8 ${
              isNarrative
                ? "border-[#FFC300]/30 bg-gradient-to-br from-[#19160C] via-[#131313] to-[#111111]"
                : "border-white/12 bg-[#131313]"
            }`}
          >
            {/* Section Board Header */}
            <div className="mb-7 flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                {typeof section.score === "number" ? (
                  <SectionScoreRing
                    score={section.score}
                    label={titleTr}
                    size={64}
                    strokeWidth={6}
                  />
                ) : (
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#FFC300]/35 bg-[#FFC300]/15 text-[#FFC300]">
                    {isNextSteps ? (
                      <Compass className="h-7 w-7" aria-hidden="true" />
                    ) : (
                      <Sparkles className="h-7 w-7" aria-hidden="true" />
                    )}
                  </div>
                )}

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2
                      id={`section-heading-${section.id}`}
                      className="font-sans text-xl font-black tracking-tight text-white sm:text-2xl"
                    >
                      {titleTr}
                    </h2>
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-extrabold ${statusClasses}`}
                    >
                      {statusMeta.label}
                    </span>
                  </div>

                  <p className="mt-1 text-xs text-neutral-400 sm:text-sm">
                    {isNextSteps
                      ? "Sitenizin büyüme potansiyelini hızla açığa çıkaracak öncelikli yol haritası notları"
                      : isNarrative
                        ? "Uzman analiz motorunun siteniz hakkındaki yönetici özeti ve stratejik değerlendirmesi"
                        : `Bu kategoride ${findings.length} tespit notu ve ${recommendations.length} aksiyon önerisi panoya eklendi`}
                  </p>
                </div>
              </div>

              {/* Count Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {findings.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs font-bold text-sky-300">
                    <SearchCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{findings.length} Tespit</span>
                  </span>
                )}
                {recommendations.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFC300]/30 bg-[#FFC300]/10 px-3 py-1 font-mono text-xs font-bold text-[#FFC300]">
                    <CheckSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{recommendations.length} Aksiyon</span>
                  </span>
                )}
              </div>
            </div>

            {/* Pinned Post-it Note Board Columns */}
            <div className="space-y-7">
              {findings.length > 0 && (
                <div>
                  <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-widest text-sky-300">
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tespitler &amp; Bulgular</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {findings.map((note, idx) => (
                      <StickyNoteCard
                        key={`${section.id}-finding-${idx}`}
                        note={note}
                        variant="finding"
                        index={idx}
                      />
                    ))}
                  </div>
                </div>
              )}

              {recommendations.length > 0 && (
                <div>
                  <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-widest text-[#FFC300]">
                    <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {isNextSteps ? "Öncelikli Yol Haritası & Aksiyonlar" : "Aksiyon Önerileri"}
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {recommendations.map((note, idx) => (
                      <StickyNoteCard
                        key={`${section.id}-rec-${idx}`}
                        note={note}
                        variant="recommendation"
                        index={idx}
                        isRoadmap={isNextSteps}
                      />
                    ))}
                  </div>
                </div>
              )}

              {findings.length === 0 && recommendations.length === 0 && (
                <p className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-neutral-300">
                  Bu bölüm için ek tespit veya aksiyon notu bildirilmedi.
                </p>
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
};
