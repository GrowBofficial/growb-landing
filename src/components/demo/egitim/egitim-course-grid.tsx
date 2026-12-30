import React from "react";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import styles from "./egitim.module.css";

type TileTone = "strong" | "primarySoft" | "accentSoft" | "white";

const MOSAIC_SPANS: Record<number, readonly number[]> = {
  2: [7, 5],
  3: [4, 4, 4],
  4: [7, 5, 5, 7],
  5: [7, 5, 4, 4, 4],
  6: [7, 5, 5, 7, 7, 5],
  7: [7, 5, 4, 4, 4, 5, 7],
  8: [7, 5, 4, 4, 4, 4, 4, 4],
};

const SPAN_CLASSES: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
};

const MOSAIC_TONES: readonly TileTone[] = [
  "strong",
  "accentSoft",
  "white",
  "primarySoft",
  "accentSoft",
  "strong",
  "primarySoft",
  "white",
];

// 5-element cycle avoids identical vertical stripes in 2-, 3-, and 4-column grids
const COMPACT_TONES: readonly TileTone[] = [
  "white",
  "primarySoft",
  "accentSoft",
  "white",
  "primarySoft",
];

function getToneClass(tone: TileTone): string {
  switch (tone) {
    case "strong":
      return styles.tileStrong ?? "";
    case "primarySoft":
      return styles.tilePrimarySoft ?? "";
    case "accentSoft":
      return styles.tileAccentSoft ?? "";
    default:
      return styles.tileWhite ?? "";
  }
}

export interface EgitimCourseItem {
  name: string;
  href: string | null;
}

export interface EgitimCourseGridProps {
  items: readonly EgitimCourseItem[];
  location: string;
  hasWhatsapp: boolean;
  primaryLabel: string;
  phone: string;
}

export function EgitimCourseGrid({
  items,
  location,
  hasWhatsapp,
  primaryLabel,
  phone,
}: EgitimCourseGridProps) {
  if (items.length === 1 && items[0]) {
    return (
      <PosterCourseBlock
        course={items[0].name}
        location={location}
        href={items[0].href}
        hasWhatsapp={hasWhatsapp}
        primaryLabel={primaryLabel}
        phone={phone}
      />
    );
  }

  const isCompact = items.length >= 9;
  const tones = isCompact ? COMPACT_TONES : MOSAIC_TONES;

  return (
    <ul
      aria-label="Eğitim programları"
      data-demo-section="courses"
      className={
        isCompact
          ? "grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 lg:grid-cols-4"
          : "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-12 lg:gap-4"
      }
    >
      {items.map((item, index) => {
        const toneClass = getToneClass(tones[index % tones.length] ?? "white");
        const slotNum = String(index + 1).padStart(2, "0");
        const spanClass = isCompact
          ? ""
          : (SPAN_CLASSES[MOSAIC_SPANS[items.length]?.[index] ?? 4] ?? "lg:col-span-4");
        const tileClass = isCompact
          ? `${styles.courseBlock} ${toneClass} min-h-[104px] w-full rounded-[18px] p-3.5 sm:min-h-[116px] sm:rounded-[20px] sm:p-4`
          : `${styles.courseBlock} ${toneClass} min-h-[120px] w-full rounded-[22px] p-4 sm:min-h-[150px] sm:rounded-[24px] sm:p-6`;

        const content = (
          <>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-semibold tabular-nums opacity-70 ${
                  isCompact ? "text-[11px]" : "text-[12px]"
                }`}
              >
                {slotNum}
              </span>
              {item.href &&
                (isCompact ? (
                  <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 opacity-70" />
                ) : (
                  <span className="inline-flex items-center gap-1 text-[12px] font-medium opacity-80">
                    <span>{hasWhatsapp ? "Bilgi sor" : "Ara"}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                ))}
            </div>
            <span
              className={
                isCompact
                  ? "mt-2.5 block text-[14.5px] font-semibold leading-snug sm:text-[15.5px]"
                  : "mt-4 block text-[1.15rem] font-semibold leading-snug tracking-[-0.015em] sm:text-[1.35rem] lg:text-[1.5rem]"
              }
            >
              {item.name}
            </span>
          </>
        );

        return (
          <li key={item.name} className={`flex ${spanClass}`}>
            {item.href ? (
              <a
                href={item.href}
                data-course-block="true"
                target={hasWhatsapp ? "_blank" : undefined}
                rel={hasWhatsapp ? "noopener noreferrer" : undefined}
                aria-label={
                  hasWhatsapp
                    ? `${item.name} için WhatsApp’tan bilgi al`
                    : `${item.name} için ara ${phone}`
                }
                className={tileClass}
              >
                {content}
              </a>
            ) : (
              <div className={tileClass}>{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

interface PosterCourseBlockProps {
  course: string;
  location: string;
  href: string | null;
  hasWhatsapp: boolean;
  primaryLabel: string;
  phone: string;
}

function PosterCourseBlock({
  course,
  location,
  href,
  hasWhatsapp,
  primaryLabel,
  phone,
}: PosterCourseBlockProps) {
  const inner = (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13px] font-semibold tracking-[0.04em] opacity-85">
          {location ? `${location} · Eğitim Programı` : "Eğitim Programı"}
        </span>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--eg-tile-strong-divider)]">
          <ArrowUpRight size={20} aria-hidden="true" />
        </span>
      </div>

      <div className="my-6 sm:my-10">
        <p className="max-w-[22ch] text-[1.85rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.75rem] lg:text-[3.5rem]">
          {course}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--eg-tile-strong-divider)] pt-5">
        <span className="inline-flex items-center gap-2 text-[15px] font-semibold sm:text-[16px]">
          {hasWhatsapp ? (
            <MessageCircle size={18} aria-hidden="true" />
          ) : (
            <Phone size={18} aria-hidden="true" />
          )}
          <span>{hasWhatsapp ? primaryLabel : `${primaryLabel} · ${phone}`}</span>
        </span>
        <span className="text-[13.5px] opacity-85">
          {hasWhatsapp ? "WhatsApp üzerinden doğrudan bilgi alın" : "Doğrudan telefonla bilgi alın"}
        </span>
      </div>
    </>
  );

  const posterClasses = `${styles.courseBlock} ${styles.tileStrong} rounded-[26px] p-6 sm:rounded-[30px] sm:p-10`;

  if (!href) {
    return (
      <div data-demo-section="courses" className={posterClasses}>
        {inner}
      </div>
    );
  }

  return (
    <a
      href={href}
      data-course-block="true"
      data-demo-section="courses"
      target={hasWhatsapp ? "_blank" : undefined}
      rel={hasWhatsapp ? "noopener noreferrer" : undefined}
      aria-label={
        hasWhatsapp ? `${course} için ${primaryLabel}` : `${course} için ${primaryLabel} · ${phone}`
      }
      className={posterClasses}
    >
      {inner}
    </a>
  );
}
