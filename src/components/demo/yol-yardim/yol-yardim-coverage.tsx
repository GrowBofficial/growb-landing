import React from "react";
import { MapPin } from "lucide-react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import styles from "./yol-yardim.module.css";

interface YolYardimCoverageProps {
  areas: string[];
  city: string;
  surface?: "white" | "mist";
}

function AreaList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 text-[15px] font-medium text-[#0f172a] sm:grid-cols-2 sm:text-base">
      {items.map((area) => (
        <li key={area} className="flex items-center gap-2.5 border-b border-[#0f172a]/10 pb-3">
          <MapPin
            size={16}
            aria-hidden="true"
            className="shrink-0 text-[var(--demo-accent)]"
            strokeWidth={2.2}
          />
          <span>{area}</span>
        </li>
      ))}
    </ul>
  );
}

export function YolYardimCoverage({ areas, city, surface = "mist" }: YolYardimCoverageProps) {
  if (areas.length === 0) return null;

  const visibleCount = 8;
  const primaryAreas = areas.slice(0, visibleCount);
  const extraAreas = areas.slice(visibleCount);

  return (
    <section
      id="bolgeler"
      aria-labelledby="yy-coverage-heading"
      data-demo-section="coverage"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Hizmet Alanı
          </p>
          <h2 id="yy-coverage-heading" className="mt-2.5">
            Nerelere geliyoruz?
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#475569]">
            {city} ve çevresinde sık çağrı aldığımız bölgeler aşağıda. Farklı bir nokta ya da
            bağlantı yolu için de arayıp sorabilirsiniz.
          </p>
        </div>

        <div>
          <AreaList items={primaryAreas} />
          {extraAreas.length > 0 && (
            <div className="mt-3">
              <DemoDisclosure title={`Diğer hizmet bölgeleri (${extraAreas.length})`}>
                <div className="pt-1">
                  <AreaList items={extraAreas} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
