import React from "react";
import { MapPin } from "lucide-react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import styles from "./yapi.module.css";

interface YapiCoverageProps {
  areas: string[];
  city: string;
  hasFreeSurvey: boolean;
  surface?: "white" | "concrete";
}

function AreaList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-0 text-[15.5px] font-semibold text-[#141210] sm:grid-cols-2">
      {items.map((area) => (
        <li key={area} className="flex items-center gap-3 border-b border-[#171513]/15 py-3.5">
          <MapPin
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[var(--demo-accent)]"
            strokeWidth={2.2}
          />
          <span className="min-w-0 leading-snug">{area}</span>
        </li>
      ))}
    </ul>
  );
}

export function YapiCoverage({ areas, city, hasFreeSurvey, surface = "white" }: YapiCoverageProps) {
  if (areas.length === 0) return null;

  const visible = areas.slice(0, 10);
  const hidden = areas.slice(10);

  return (
    <section
      id="bolgeler"
      aria-labelledby="ym-coverage-heading"
      data-demo-section="coverage"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[var(--demo-accent)]" />
            <span>Çalışma Bölgeleri</span>
          </p>
          <h2 id="ym-coverage-heading" className="mt-3">
            Nerelerde çalışıyoruz?
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#47433e]">
            {hasFreeSurvey
              ? `${city} ve listelenen bölgelerde yerinde ücretsiz keşif ve saha çalışması için ulaşabilirsiniz. Yakın çevre noktalar için de arayıp sorabilirsiniz.`
              : `${city} ve listelenen bölgelerde saha çalışması için doğrudan ulaşabilirsiniz. Yakın çevre noktalar için de arayıp sorabilirsiniz.`}
          </p>
        </div>

        <div className="border-t border-[#171513]/15">
          <AreaList items={visible} />
          {hidden.length > 0 && (
            <div className="mt-2">
              <DemoDisclosure title={`Diğer çalışma bölgeleri (${hidden.length})`}>
                <div className="pt-1">
                  <AreaList items={hidden} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
