import React from "react";
import { Truck } from "lucide-react";
import { DemoEditorialPhoto } from "../shared/demo-editorial-photo";
import styles from "./tasimacilik.module.css";

interface TasimacilikStoryProps {
  aboutText?: string;
  fleetSummary?: string;
  badges: string[];
  surface?: "white" | "paper";
}

export function TasimacilikStory({
  aboutText,
  fleetSummary,
  badges,
  surface = "paper",
}: TasimacilikStoryProps) {
  if (!aboutText && !fleetSummary && badges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      data-demo-section="about"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.storyGrid}>
        <div className="w-full">
          <DemoEditorialPhoto
            src="/demo/tasimacilik/tasinma-gunu.webp"
            alt="Taşınma sabahında kolilerin yanında güneşli pencere önünde çay molası veren bir çift"
            sizes="(min-width: 1280px) 520px, (min-width: 768px) 44vw, 100vw"
            variant="secondary"
            className="max-h-[22rem] md:aspect-[1.15] md:max-h-none"
          />
        </div>

        <div className="min-w-0">
          <h2>Bizi tanıyın</h2>

          {aboutText && (
            <p className="mt-5 max-w-[54ch] whitespace-pre-line text-[16px] leading-[1.72] text-[#3c4841]">
              {aboutText}
            </p>
          )}

          {fleetSummary && (
            <div className="border-[#19251f]/12 mt-7 border-t pt-6">
              <h3 className="flex items-center gap-2.5 text-[1.05rem] font-bold tracking-[-0.02em] text-[var(--demo-ink)]">
                <Truck size={19} aria-hidden="true" strokeWidth={1.8} />
                <span>Araçlarımız</span>
              </h3>
              <p className="mt-2.5 max-w-[52ch] text-[15.5px] leading-[1.68] text-[#48544c]">
                {fleetSummary}
              </p>
            </div>
          )}

          {badges.length > 0 && (
            <ul
              aria-label="Öne çıkan çalışma özellikleri"
              className="border-[#19251f]/12 mt-7 flex flex-wrap gap-x-6 gap-y-2.5 border-t pt-5 text-[15px] font-semibold text-[#19251f]"
            >
              {badges.map((badge) => (
                <li key={badge} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 shrink-0 rounded-full bg-[var(--demo-accent)]"
                  />
                  <span>{badge}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
