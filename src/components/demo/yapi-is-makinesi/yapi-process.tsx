import React from "react";
import Image from "next/image";
import { DemoProcessSteps, type DemoProcessStep } from "../shared/demo-process-steps";
import { YAPI_DETAIL_PHOTO, type YapiSiteNote } from "./yapi-media";
import styles from "./yapi.module.css";

interface YapiProcessProps {
  intro: string;
  steps: readonly DemoProcessStep[];
  siteNotes: readonly YapiSiteNote[];
  showDetailPhoto?: boolean;
  surface?: "white" | "concrete";
}

export function YapiProcess({
  intro,
  steps,
  siteNotes,
  showDetailPhoto = false,
  surface = "concrete",
}: YapiProcessProps) {
  const noteSurface = surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white";

  return (
    <section
      id="surec"
      aria-labelledby="ym-process-heading"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.band}>
        <div
          className={
            showDetailPhoto
              ? "mb-10 grid items-end gap-8 lg:mb-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
              : "mb-10 max-w-[58ch] lg:mb-12"
          }
        >
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
              <span aria-hidden="true" className="h-[2px] w-5 bg-[var(--demo-accent)]" />
              <span>İş Süreci</span>
            </p>
            <h2 id="ym-process-heading" className="mt-3">
              İş nasıl ilerler?
            </h2>
            <p className="mt-3.5 max-w-[54ch] text-[15.5px] leading-[1.68] text-[#47433e]">
              {intro}
            </p>
          </div>

          {showDetailPhoto && (
            <div className={styles.detailPhotoFrame}>
              <Image
                src={YAPI_DETAIL_PHOTO.src}
                alt={YAPI_DETAIL_PHOTO.alt}
                fill
                sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, 94vw"
                className="object-cover"
              />
            </div>
          )}
        </div>

        <DemoProcessSteps steps={steps} variant="structural" />

        <div className={`mt-10 border border-[#171513]/15 p-6 sm:p-7 lg:mt-12 ${noteSurface}`}>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.13em] text-[var(--demo-ink)]">
            Aramadan Önce Hazırlayabileceğiniz Bilgiler
          </p>
          <ul className="mt-4 grid gap-6 md:grid-cols-3 md:gap-8">
            {siteNotes.map((note) => (
              <li key={note.title} className="border-l-2 border-[#171513]/20 pl-4">
                <h3 className="text-[15px] font-extrabold text-[#141210]">{note.title}</h3>
                <p className="mt-1.5 text-[14px] leading-[1.64] text-[#47433e]">{note.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
