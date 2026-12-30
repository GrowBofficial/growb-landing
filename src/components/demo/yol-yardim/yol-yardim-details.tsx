import React from "react";
import { Bike, Bus, Car, CarFront, Truck } from "lucide-react";
import styles from "./yol-yardim.module.css";

function vehicleIcon(type: string) {
  const name = type.toLocaleLowerCase("tr-TR");
  if (/moto|scooter/.test(name)) return Bike;
  if (/minibüs|otobüs|midibüs|servis/.test(name)) return Bus;
  if (/kamyon|tır|ticari|panelvan|kamyonet|ağır|pikap|karavan|traktör/.test(name)) return Truck;
  if (/suv|4x4|jeep|arazi/.test(name)) return CarFront;
  return Car;
}

interface YolYardimVehiclesProps {
  vehicleTypes: string[];
  surface?: "white" | "mist";
}

export function YolYardimVehicles({ vehicleTypes, surface = "white" }: YolYardimVehiclesProps) {
  if (vehicleTypes.length === 0) return null;

  return (
    <section
      id="arac-turleri"
      aria-labelledby="yy-vehicles-heading"
      data-demo-section="vehicles"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Araç Sınıfları
          </p>
          <h2 id="yy-vehicles-heading" className="mt-2.5">
            Destek verilen araç türleri
          </h2>
          <p className="mt-4 max-w-[36ch] text-[15.5px] leading-[1.68] text-[#475569]">
            Aradığınızda aracınızın sınıfını ve yürür durumda olup olmadığını söylemeniz uygun
            hazırlık için yeterlidir.
          </p>
        </div>

        <ul
          className={`grid gap-3.5 ${
            vehicleTypes.length === 1
              ? "grid-cols-1"
              : vehicleTypes.length <= 4
                ? "grid-cols-1 sm:grid-cols-2"
                : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          }`}
        >
          {vehicleTypes.map((type) => {
            const Icon = vehicleIcon(type);
            return (
              <li
                key={type}
                className={`border-[#0f172a]/12 flex items-center gap-3 rounded-xl border px-4 py-4 font-semibold text-[#0f172a] ${
                  surface === "white" ? "bg-[var(--demo-paper)]" : "bg-white"
                }`}
              >
                <span className="bg-[var(--demo-ink)]/10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--demo-ink)]">
                  <Icon size={19} aria-hidden="true" strokeWidth={1.9} />
                </span>
                <span className="min-w-0 text-[15px] leading-snug">{type}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

interface YolYardimAboutProps {
  businessName: string;
  aboutText?: string;
  trustBadges: string[];
  surface?: "white" | "mist";
}

export function YolYardimAbout({
  businessName,
  aboutText,
  trustBadges,
  surface = "mist",
}: YolYardimAboutProps) {
  if (!aboutText && trustBadges.length === 0) return null;

  return (
    <section
      id="hakkimizda"
      aria-labelledby="yy-about-heading"
      data-demo-section="about"
      className={surface === "white" ? "bg-white" : "bg-[var(--demo-paper)]"}
    >
      <div className={styles.section}>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--demo-ink)]">
            Hakkımızda
          </p>
          <h2 id="yy-about-heading" className="mt-2.5">
            {businessName.length > 42 ? "Bizi tanıyın" : businessName}
          </h2>
        </div>

        <div className="min-w-0">
          {aboutText && (
            <p className="max-w-[58ch] whitespace-pre-line text-[16px] leading-[1.74] text-[#334155]">
              {aboutText}
            </p>
          )}

          {trustBadges.length > 0 && (
            <ul
              aria-label="Öne çıkan bilgiler"
              className={`flex flex-wrap gap-x-6 gap-y-3 text-[15px] font-semibold text-[#0f172a] ${
                aboutText ? "border-[#0f172a]/12 mt-7 border-t pt-6" : ""
              }`}
            >
              {trustBadges.map((badge) => (
                <li key={badge} className="flex items-center gap-2.5">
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
