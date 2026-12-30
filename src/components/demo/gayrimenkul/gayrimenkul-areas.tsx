import React from "react";
import { MapPin } from "lucide-react";
import { DemoDisclosure } from "../shared/demo-disclosure";
import styles from "./gayrimenkul.module.css";

interface GayrimenkulAreasProps {
  areas: string[];
  intro: string;
  surface?: "white" | "alabaster";
}

function AreaDirectory({ items, single }: { items: string[]; single: boolean }) {
  return (
    <ul
      className={`grid gap-x-10 gap-y-0 text-[15.5px] font-medium text-[#191816] ${
        single ? "max-w-lg grid-cols-1" : "sm:grid-cols-2"
      }`}
    >
      {items.map((area) => (
        <li key={area} className="border-[#191816]/14 flex items-center gap-3 border-b py-4">
          <MapPin
            size={15}
            aria-hidden="true"
            className="shrink-0 text-[var(--demo-accent)]"
            strokeWidth={1.8}
          />
          <span className="min-w-0 leading-snug">{area}</span>
        </li>
      ))}
    </ul>
  );
}

export function GayrimenkulAreas({ areas, intro, surface = "alabaster" }: GayrimenkulAreasProps) {
  if (areas.length === 0) return null;

  const isSingle = areas.length === 1;
  const visible = areas.slice(0, 10);
  const hidden = areas.slice(10);

  return (
    <section
      id="bolgeler"
      aria-labelledby="gm-areas-heading"
      data-demo-section="coverage"
      className={surface === "white" ? "bg-white" : "bg-[var(--gm-band)]"}
    >
      <div className={styles.section}>
        <div className="md:sticky md:top-24">
          <p className={styles.eyebrow}>
            <span aria-hidden="true" className={styles.eyebrowLine} />
            <span>Bölge Bilgisi</span>
          </p>
          <h2 id="gm-areas-heading" className="mt-3">
            {isSingle ? "Çalışma bölgemiz" : "Hangi bölgeleri yakından tanıyoruz?"}
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.7] text-[#5a554e]">{intro}</p>
        </div>

        <div className={`border-[#191816]/14 border-t ${isSingle ? "max-w-lg" : ""}`}>
          <AreaDirectory items={visible} single={isSingle} />
          {hidden.length > 0 && (
            <div className="mt-2">
              <DemoDisclosure title={`Diğer bölgeler (${hidden.length})`}>
                <div className="pt-1">
                  <AreaDirectory items={hidden} single={false} />
                </div>
              </DemoDisclosure>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
