import React from "react";
import { Phone } from "lucide-react";
import { buildTelHref, buildWhatsAppHref } from "@/lib/growb-demo-types";
import { EgitimCourseGrid } from "./egitim-course-grid";
import styles from "./egitim.module.css";

export interface EgitimBoardHeroProps {
  businessName: string;
  tagline: string;
  location: string;
  courses: readonly string[];
  phone: string;
  whatsappPhone?: string;
  hasTrialLesson: boolean;
  primaryLabel: string;
}

export function buildCourseMessage(
  businessName: string,
  course: string,
  hasTrialLesson: boolean
): string {
  if (hasTrialLesson) {
    return `Merhaba ${businessName}, ${course} programı hakkında bilgi almak ve deneme dersi sormak istiyorum.`;
  }
  return `Merhaba ${businessName}, ${course} programı hakkında bilgi alabilir miyim?`;
}

export function EgitimBoardHero({
  businessName,
  tagline,
  location,
  courses,
  phone,
  whatsappPhone,
  hasTrialLesson,
  primaryLabel,
}: EgitimBoardHeroProps) {
  const telHref = buildTelHref(phone);
  const hasWhatsapp = Boolean(buildWhatsAppHref(whatsappPhone));

  const courseItems = courses.map((course) => ({
    name: course,
    href:
      buildWhatsAppHref(whatsappPhone, buildCourseMessage(businessName, course, hasTrialLesson)) ??
      telHref,
  }));

  return (
    <section
      id="programlar"
      aria-labelledby="eg-hero-question"
      data-demo-section="hero"
      className="pb-6 pt-4 sm:pb-10 sm:pt-7 lg:pb-12 lg:pt-8"
    >
      <div className={styles.boardContainer}>
        {/* Question header strip — compact on phones so first courses show without scrolling */}
        <div className="mb-4 flex flex-col gap-2.5 sm:mb-6 lg:mb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div className="max-w-[44rem]">
            <h1 id="eg-hero-question" className={styles.questionHeading}>
              Ne öğrenmek istiyorsunuz?
            </h1>
            <p className="mt-2 max-w-[58ch] text-[14.5px] leading-[1.55] text-[#3f4650] sm:mt-3 sm:text-[16.5px]">
              {tagline}
            </p>
          </div>

          <div className="hidden shrink-0 flex-col items-end gap-1.5 text-right lg:flex">
            <p className="text-[13px] font-medium text-[#4a515a]">
              {hasWhatsapp
                ? "Bir programa tıklayın, WhatsApp’tan doğrudan sorun."
                : "Bir program seçip doğrudan telefonla bilgi alın."}
            </p>
            {telHref && (
              <a
                href={telHref}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold tabular-nums text-[var(--eg-primary-ink)] underline-offset-4 hover:underline"
              >
                <Phone size={14} aria-hidden="true" />
                <span>{phone}</span>
              </a>
            )}
          </div>
        </div>

        <EgitimCourseGrid
          items={courseItems}
          location={location}
          hasWhatsapp={hasWhatsapp}
          primaryLabel={primaryLabel}
          phone={phone}
        />
      </div>
    </section>
  );
}
